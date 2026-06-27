

from rest_framework import generics
from audit.models import AuditLog
from audit.serializers import AuditLogSerializer
from core.permissions import EstAdmin
from patients.models import Patient
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

class AuditLogListView(generics.ListAPIView):
    """
    GET /api/audit/logs/
    Accessible uniquement par l'admin.
    """
    serializer_class = AuditLogSerializer
    queryset = AuditLog.objects.all().order_by('-timestamp')

    def get_permissions(self):
        return [EstAdmin()]

    def get_queryset(self):
        qs = super().get_queryset()
        # Filtres optionnels via query params
        action = self.request.query_params.get('action')
        succes = self.request.query_params.get('succes')
        if action:
            qs = qs.filter(action=action)
        if succes is not None:
            qs = qs.filter(succes=succes.lower() == 'true')
        return qs
#nouveau truc
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mes_acces(request):
    """
    GET /api/audit/mes-acces/
    Retourne les logs d'accès au dossier du patient connecté.
    """
    try:
        patient = Patient.objects.get(utilisateur=request.user)

        # Récupérer tous les logs liés au dossier de ce patient
        logs = AuditLog.objects.filter(
            ressource__in=['Patient', 'DossierMedical', 'Consultation'],
            ressource_id=patient.id,
        ).order_by('-timestamp')[:50]

        serializer = AuditLogSerializer(logs, many=True)
        return Response(serializer.data)

    except Patient.DoesNotExist:
        return Response([], status=200)
