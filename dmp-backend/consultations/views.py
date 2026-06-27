from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from consultations.models import Consultation, Prescription
from consultations.serializers import (
    ConsultationSerializer,
    PrescriptionSerializer
)
from core.permissions import EstMedecin
from audit.utils import creer_log, get_client_ip


class ConsultationListView(generics.ListCreateAPIView):
    serializer_class = ConsultationSerializer

    def get_queryset(self):
        user = self.request.user
        dossier_id = self.request.query_params.get('dossier')

        # Patient — voit uniquement ses propres consultations
        if user.role == 'PATIENT':
            try:
                from patients.models import Patient
                patient = Patient.objects.get(utilisateur=user)
                return Consultation.objects.filter(
                    dossier=patient.dossier
                )
            except Exception:
                return Consultation.objects.none()

        # Médecin / Infirmier
        qs = Consultation.objects.all()
        if dossier_id:
            qs = qs.filter(dossier_id=dossier_id)
        if user.role in ['MEDECIN', 'INFIRMIER']:
            qs = qs.filter(etablissement=user.etablissement)
        return qs

    def get_permissions(self):
        # Patient peut lire, médecin peut créer
        if self.request.method == 'GET':
            return [IsAuthenticated()]
        return [EstMedecin()]

    def perform_create(self, serializer):
        consultation = serializer.save(
            medecin=self.request.user,
            etablissement=self.request.user.etablissement
        )
        creer_log(
            utilisateur=self.request.user,
            action='CREATION',
            ressource='Consultation',
            ressource_id=consultation.id,
            adresse_ip=get_client_ip(self.request),
            details={
                'dossier_id': consultation.dossier.id,
                'etablissement': str(self.request.user.etablissement)
            }
        )


class PrescriptionListView(generics.ListCreateAPIView):
    serializer_class = PrescriptionSerializer

    def get_queryset(self):
        consultation_id = self.request.query_params.get('consultation')
        if consultation_id:
            return Prescription.objects.filter(
                consultation_id=consultation_id
            )
        return Prescription.objects.all()

    def get_permissions(self):
        return [EstMedecin()]
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def ajouter_prescription(request, consultation_id):
    """
    POST /api/consultations/:id/prescriptions/
    Ajouter une prescription à une consultation existante.
    """
    try:
        consultation = Consultation.objects.get(pk=consultation_id)
    except Consultation.DoesNotExist:
        return Response(
            {'detail': 'Consultation introuvable.'},
            status=status.HTTP_404_NOT_FOUND
        )

    data = request.data.copy()
    data['consultation'] = consultation_id

    serializer = PrescriptionSerializer(data=data)
    if serializer.is_valid():
        prescription = serializer.save(consultation=consultation)
        creer_log(
            utilisateur=request.user,
            action='CREATION',
            ressource='Prescription',
            ressource_id=prescription.id,
            adresse_ip=get_client_ip(request),
            details={
                'consultation_id': consultation_id,
                'medicament': str(prescription.medicament)
            }
        )
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )
    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )
