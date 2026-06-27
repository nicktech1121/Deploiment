
from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.utils import timezone
from patients.models import Patient, DossierMedical, DemandePartage, Anamnese, DocumentMedical
from patients.serializers import (
    PatientSerializer,
    DossierMedicalSerializer,
    DemandePartageSerializer,
    DocumentMedicalSerializer
)
from core.permissions import EstMedecin, EstInfirmier, EstAdmin
from audit.utils import creer_log, get_client_ip


class PatientListView(generics.ListCreateAPIView):
    serializer_class = PatientSerializer

    def get_queryset(self):
        user = self.request.user

        if user.role == 'ADMIN':
            return Patient.objects.all()

        if user.role in ['MEDECIN', 'INFIRMIER', 'MEDECIN_VISITEUR']:
            if not user.etablissement:
                return Patient.objects.none()

            qs_etablissement = Patient.objects.filter(
                dossier__etablissement_ref=user.etablissement
            )
            qs_partages = Patient.objects.filter(
                dossier__demandes_partage__demandeur=user,
                dossier__demandes_partage__statut='APPROUVE',
                dossier__demandes_partage__date_expiration__gt=timezone.now()
            )
            return (qs_etablissement | qs_partages).distinct()

        return Patient.objects.filter(utilisateur=user)

    def get_permissions(self):
        return [EstInfirmier()]

    def create(self, request, *args, **kwargs):
        if not request.user.etablissement:
            return Response(
                {
                    'detail': 'Votre compte n\'est pas lié à un '
                              'établissement. Contactez l\'administrateur.'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        champs_anamnese = [
            'diabete', 'hypertension', 'asthme',
            'maladies_cardiaques', 'tuberculose', 'vih_sida',
            'drepanocytose', 'epilepsie', 'cancer',
            'insuffisance_renale', 'autre_maladie',
            'diabete_familial', 'cancer_familial',
            'hypertension_familiale',
            'maladies_cardiaques_familiales',
            'fumeur', 'alcool', 'activite_physique',
            'profession', 'notes_complementaires'
        ]

        donnees_patient = {
            k: v for k, v in request.data.items()
            if k not in champs_anamnese
        }
        donnees_anamnese = {
            k: v for k, v in request.data.items()
            if k in champs_anamnese
        }

        serializer = self.get_serializer(data=donnees_patient)
        serializer.is_valid(raise_exception=True)
        patient = serializer.save()

        # Anamnèse
        if donnees_anamnese:
            Anamnese.objects.create(
                patient=patient,
                **donnees_anamnese
            )
        else:
            Anamnese.objects.create(patient=patient)

        # Dossier médical lié à l'établissement du médecin
        DossierMedical.objects.create(
            patient=patient,
            etablissement_ref=request.user.etablissement,
            est_actif=True
        )

        creer_log(
            utilisateur=request.user,
            action='CREATION',
            ressource='Patient',
            ressource_id=patient.id,
            adresse_ip=get_client_ip(request),
            details={
                'numero': patient.numero_patient,
                'etablissement': str(request.user.etablissement)
            }
        )

        headers = self.get_success_headers(serializer.data)
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
            headers=headers
        )


class PatientDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = PatientSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return Patient.objects.all()

        if user.role in ['MEDECIN', 'INFIRMIER']:
            if not user.etablissement:
                return Patient.objects.none()
            qs_etablissement = Patient.objects.filter(
                dossier__etablissement_ref=user.etablissement
            )
            qs_partages = Patient.objects.filter(
                dossier__demandes_partage__demandeur=user,
                dossier__demandes_partage__statut='APPROUVE',
                dossier__demandes_partage__date_expiration__gt=timezone.now()
            )
            return (qs_etablissement | qs_partages).distinct()

        if user.role == 'MEDECIN_VISITEUR':
            return Patient.objects.filter(
                dossier__demandes_partage__demandeur=user,
                dossier__demandes_partage__statut='APPROUVE',
                dossier__demandes_partage__date_expiration__gt=timezone.now()
            ).distinct()

        return Patient.objects.filter(utilisateur=user)

    def get_permissions(self):
        return [IsAuthenticated()]

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        creer_log(
            utilisateur=request.user,
            action='LECTURE',
            ressource='Patient',
            ressource_id=instance.id,
            adresse_ip=get_client_ip(request),
            details={'numero': instance.numero_patient}
        )
        return super().retrieve(request, *args, **kwargs)


class DossierDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = DossierMedicalSerializer
    queryset = DossierMedical.objects.all()

    def get_permissions(self):
        return [IsAuthenticated()]

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        creer_log(
            utilisateur=request.user,
            action='LECTURE',
            ressource='DossierMedical',
            ressource_id=instance.id,
            adresse_ip=get_client_ip(request),
            details={'patient': instance.patient.numero_patient}
        )
        return super().retrieve(request, *args, **kwargs)


class DemandePartageListView(generics.ListCreateAPIView):
    serializer_class = DemandePartageSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return DemandePartage.objects.all()
        return DemandePartage.objects.filter(demandeur=user)

    def get_permissions(self):
        return [IsAuthenticated()]


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mon_dossier(request):
    try:
        patient = Patient.objects.get(utilisateur=request.user)
        serializer = PatientSerializer(patient)
        creer_log(
            utilisateur=request.user,
            action='LECTURE',
            ressource='Patient',
            ressource_id=patient.id,
            adresse_ip=get_client_ip(request),
            details={
                'numero': patient.numero_patient,
                'acces': 'portail patient'
            }
        )
        return Response(serializer.data)
    except Patient.DoesNotExist:
        return Response(
            {'detail': 'Aucun dossier médical trouvé.'},
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def partage_list(request):
    if request.method == 'GET':
        demandes = DemandePartage.objects.filter(
            demandeur=request.user
        ).order_by('-date_demande')
        serializer = DemandePartageSerializer(demandes, many=True)
        return Response(serializer.data)

    serializer = DemandePartageSerializer(
        data=request.data,
        context={'request': request}
    )
    if serializer.is_valid():
        demande = serializer.save(demandeur=request.user)
        creer_log(
            utilisateur=request.user,
            action='PARTAGE',
            ressource='DemandePartage',
            ressource_id=demande.id,
            adresse_ip=get_client_ip(request),
            details={'dossier_id': demande.dossier.id}
        )
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )
    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def partage_recus(request):
    if not request.user.etablissement:
        return Response([])

    demandes = DemandePartage.objects.filter(
        dossier__etablissement_ref=request.user.etablissement
    ).exclude(
        demandeur=request.user
    ).order_by('-date_demande')

    serializer = DemandePartageSerializer(demandes, many=True)
    return Response(serializer.data)


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def repondre_partage(request, pk):
    try:
        demande = DemandePartage.objects.get(pk=pk)
    except DemandePartage.DoesNotExist:
        return Response(
            {'detail': 'Demande introuvable.'},
            status=status.HTTP_404_NOT_FOUND
        )

    nouveau_statut = request.data.get('statut')
    if nouveau_statut not in ['APPROUVE', 'REFUSE']:
        return Response(
            {'detail': 'Statut invalide.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    from datetime import timedelta
    demande.statut = nouveau_statut
    demande.date_reponse = timezone.now()
    if nouveau_statut == 'APPROUVE':
        demande.date_expiration = timezone.now() + timedelta(days=7)
    demande.save()

    creer_log(
        utilisateur=request.user,
        action='PARTAGE',
        ressource='DemandePartage',
        ressource_id=demande.id,
        adresse_ip=get_client_ip(request),
        details={'statut': nouveau_statut}
    )

    serializer = DemandePartageSerializer(demande)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def rechercher_patient(request):
    numero = request.query_params.get('numero', '').strip()
    if not numero:
        return Response(
            {'detail': 'Numéro de patient requis.'},
            status=status.HTTP_400_BAD_REQUEST
        )
    try:
        patient = Patient.objects.get(numero_patient=numero)
        return Response({
            'id':             patient.id,
            'numero_patient': patient.numero_patient,
            'groupe_sanguin': patient.groupe_sanguin,
            'dossier_id':     patient.dossier.id
                              if hasattr(patient, 'dossier') else None
        })
    except Patient.DoesNotExist:
        return Response(
            {'detail': 'Aucun patient trouvé.'},
            status=status.HTTP_404_NOT_FOUND
        )
#nouveau truc

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def documents_patient(request, patient_id):
    """
    GET  /api/patients/:id/documents/ → liste des documents
    POST /api/patients/:id/documents/ → uploader un document
    """
    try:
        patient = Patient.objects.get(pk=patient_id)
    except Patient.DoesNotExist:
        return Response(
            {'detail': 'Patient introuvable.'},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        documents = DocumentMedical.objects.filter(
            patient=patient,
            est_actif=True
        )
        serializer = DocumentMedicalSerializer(
            documents,
            many=True,
            context={'request': request}
        )
        creer_log(
            utilisateur=request.user,
            action='LECTURE',
            ressource='DocumentMedical',
            ressource_id=patient_id,
            adresse_ip=get_client_ip(request),
            details={'patient': patient.numero_patient}
        )
        return Response(serializer.data)

    if request.method == 'POST':
        fichier = request.FILES.get('fichier')
        if not fichier:
            return Response(
                {'detail': 'Aucun fichier fourni.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Vérifier le type de fichier
        types_autorises = [
            'application/pdf',
            'image/jpeg',
            'image/png',
            'image/gif'
        ]
        if fichier.content_type not in types_autorises:
            return Response(
                {
                    'detail': 'Type de fichier non autorisé. '
                              'PDF et images uniquement.'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Vérifier la taille (max 10 Mo)
        if fichier.size > 10 * 1024 * 1024:
            return Response(
                {'detail': 'Fichier trop volumineux (max 10 Mo).'},
                status=status.HTTP_400_BAD_REQUEST
            )

        document = DocumentMedical.objects.create(
            patient=patient,
            uploaded_by=request.user,
            type_document=request.data.get('type_document', 'autre'),
            titre=request.data.get('titre', fichier.name),
            description=request.data.get('description', ''),
            fichier=fichier,
            taille=fichier.size
        )

        creer_log(
            utilisateur=request.user,
            action='CREATION',
            ressource='DocumentMedical',
            ressource_id=document.id,
            adresse_ip=get_client_ip(request),
            details={
                'patient':  patient.numero_patient,
                'fichier':  document.titre,
                'type':     document.type_document
            }
        )

        serializer = DocumentMedicalSerializer(
            document,
            context={'request': request}
        )
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def supprimer_document(request, document_id):
    """
    DELETE /api/patients/documents/:id/
    Suppression logique — le fichier reste sur le serveur.
    """
    try:
        document = DocumentMedical.objects.get(pk=document_id)
        document.est_actif = False
        document.save()
        creer_log(
            utilisateur=request.user,
            action='SUPPRESSION',
            ressource='DocumentMedical',
            ressource_id=document_id,
            adresse_ip=get_client_ip(request)
        )
        return Response(
            {'detail': 'Document supprimé.'},
            status=status.HTTP_200_OK
        )
    except DocumentMedical.DoesNotExist:
        return Response(
            {'detail': 'Document introuvable.'},
            status=status.HTTP_404_NOT_FOUND
        )
