
from rest_framework import status, generics
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.tokens import RefreshToken
from django_otp.plugins.otp_totp.models import TOTPDevice
from accounts.serializers import (
    CustomTokenObtainSerializer,
    UtilisateurSerializer,
    UtilisateurCreationSerializer
)
from accounts.models import Utilisateur
from audit.utils import creer_log, get_client_ip
import qrcode
import qrcode.image.svg
import io
import base64

class LoginView(TokenObtainPairView):
    serializer_class = CustomTokenObtainSerializer

    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)

        if response.status_code == 200:
            try:
                user = Utilisateur.objects.get(
                    username=request.data.get('username')
                )

                creer_log(
                    utilisateur=user,
                    action='CONNEXION',
                    ressource='Authentification',
                    adresse_ip=get_client_ip(request),
                    details={
                        'email': user.email,
                        'role': user.role,
                        'totp_requis': user.role != 'PATIENT'
                    },
                    succes=True
                )

                # Ajouter dans la réponse si TOTP est configuré
                response.data['totp_requis'] = (
                    user.role != 'PATIENT'
                )
                response.data['totp_configure'] = (
                    TOTPDevice.objects.filter(
                        user=user,
                        confirmed=True
                    ).exists()
                )
                response.data['user_role'] = user.role

            except Utilisateur.DoesNotExist:
                pass

        return response


@api_view(['POST'])
@permission_classes([AllowAny])
def deconnexion(request):
    """
    POST /api/auth/logout/
    Blackliste le refresh token.
    """
    try:
        refresh_token = request.data.get('refresh')
        token = RefreshToken(refresh_token)
        token.blacklist()
        creer_log(
            utilisateur=request.user
                if request.user.is_authenticated else None,
            action='DECONNEXION',
            ressource='Authentification',
            adresse_ip=get_client_ip(request),
            succes=True
        )
        return Response({'detail': 'Déconnexion réussie.'})
    except Exception:
        return Response(
            {'detail': 'Token invalide.'},
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mon_profil(request):
    """
    GET /api/auth/profil/
    Retourne le profil de l'utilisateur connecté.
    """
    serializer = UtilisateurSerializer(request.user)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def setup_totp(request):
    """
    GET /api/auth/totp/setup/
    Génère un QR code pour Google Authenticator.
    """
    user = request.user
    # Supprimer les anciens devices
    TOTPDevice.objects.filter(user=user).delete()

    # Créer un nouveau device TOTP
    device = TOTPDevice.objects.create(
        user=user,
        name=f"DMP-Hospi — {user.email}",
        confirmed=False
    )

    # Générer le QR code
    uri = device.config_url
    img = qrcode.make(uri)
    buffer = io.BytesIO()
    img.save(buffer, format='PNG')
    qr_b64 = base64.b64encode(buffer.getvalue()).decode()

    return Response({
        'qr_code': f"data:image/png;base64,{qr_b64}",
        'secret': device.key,
        'message': 'Scannez ce QR code avec Google Authenticator'
    })


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def verifier_totp(request):
    """
    POST /api/auth/totp/verify/
    Vérifie le code TOTP entré par l'utilisateur.
    """
    code = request.data.get('code')
    if not code:
        return Response(
            {'detail': 'Code TOTP requis.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    device = TOTPDevice.objects.filter(
        user=request.user
    ).first()

    if not device:
        return Response(
            {'detail': 'Aucun device TOTP configuré.'},
            status=status.HTTP_404_NOT_FOUND
        )

    if device.verify_token(code):
        device.confirmed = True
        device.save()
        return Response({'detail': 'TOTP vérifié avec succès.', 'verified': True})

    return Response(
        {'detail': 'Code incorrect.', 'verified': False},
        status=status.HTTP_400_BAD_REQUEST
    )


class UtilisateurListView(generics.ListCreateAPIView):
    """
    GET  /api/utilisateurs/  → liste (admin seulement)
    POST /api/utilisateurs/  → créer un utilisateur
    """
    queryset = Utilisateur.objects.all()

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return UtilisateurCreationSerializer
        return UtilisateurSerializer

    def get_permissions(self):
        from core.permissions import EstAdmin
        return [EstAdmin()]
