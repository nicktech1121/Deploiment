
from rest_framework import serializers
from patients.models import Patient, DossierMedical, DemandePartage, Anamnese, DocumentMedical
#nouveau truc
class AnamneseSerializer(serializers.ModelSerializer):

    class Meta:
        model  = Anamnese
        exclude = ['id', 'patient', 'date_creation', 'date_modification']

class DossierResumSerializer(serializers.ModelSerializer):

    class Meta:
        model  = DossierMedical
        fields = ['id', 'est_actif', 'notes_generales', 'date_creation']

#fin


class PatientSerializer(serializers.ModelSerializer):

    dossier  = DossierResumSerializer(read_only=True)
    anamnese = AnamneseSerializer(read_only=True)

#DossierMedical = DossierMedicalSerializer(read_only=True)

    class Meta:
        model  = Patient
        fields = [
            'id', 'numero_patient', 'nom', 'prenom',
            'date_naissance', 'telephone', 'adresse',
            'groupe_sanguin', 'allergies', 'est_actif',
            'date_creation', 'dossier', 'anamnese'
        ]
        read_only_fields = ['id', 'date_creation']


class DossierMedicalSerializer(serializers.ModelSerializer):

    patient = PatientSerializer(read_only=True)

    class Meta:
        model  = DossierMedical
        fields = [
            'id', 'patient', 'etablissement_ref',
            'est_actif', 'notes_generales',
            'date_creation', 'date_modification'
        ]
        read_only_fields = ['id', 'date_creation', 'date_modification']


#class DemandePartageSerializer(serializers.ModelSerializer):

 #   class Meta:
  #      model  = DemandePartage
   #     fields = [
    #        'id', 'dossier', 'demandeur', 'statut',
     #       'motif_demande', 'date_demande',
      #      'date_expiration', 'date_reponse'
       # ]
        #read_only_fields = [
         #   'id', 'date_demande', 'demandeur'
       # ]

   # def create(self, validated_data):
    #    validated_data['demandeur'] = self.context['request'].user
     #   return super().create(validated_data)

class DemandePartageSerializer(serializers.ModelSerializer):

    demandeur_nom     = serializers.SerializerMethodField()
    dossier_patient   = serializers.SerializerMethodField()
    etablissement_nom = serializers.SerializerMethodField()

    class Meta:
        model  = DemandePartage
        fields = [
            'id', 'dossier', 'dossier_patient',
            'demandeur', 'demandeur_nom',
            'etablissement_nom',
            'statut', 'motif_demande',
            'date_demande', 'date_expiration', 'date_reponse'
        ]
        read_only_fields = [
            'id', 'date_demande', 'demandeur',
            'demandeur_nom', 'dossier_patient',
            'etablissement_nom', 'date_reponse'
        ]

    def get_demandeur_nom(self, obj):
        if obj.demandeur:
            return (f"Dr {obj.demandeur.first_name} "
                    f"{obj.demandeur.last_name}")
        return '-'

    def get_dossier_patient(self, obj):
        try:
            p = obj.dossier.patient
            return {
                'id':             p.id,
                'numero_patient': p.numero_patient,
                'nom':            p.nom,
                'prenom':         p.prenom,
            }
        except Exception:
            return None

    def get_etablissement_nom(self, obj):
        try:
            return obj.demandeur.etablissement.nom
        except Exception:
            return '-'

    def create(self, validated_data):
        validated_data['demandeur'] = self.context['request'].user
        return super().create(validated_data)

#nouveau truc

class DocumentMedicalSerializer(serializers.ModelSerializer):

    uploaded_by_nom = serializers.SerializerMethodField()
    url_fichier     = serializers.SerializerMethodField()
    est_image       = serializers.SerializerMethodField()
    est_pdf         = serializers.SerializerMethodField()

    class Meta:
        model  = DocumentMedical
        fields = [
            'id', 'patient', 'uploaded_by', 'uploaded_by_nom',
            'type_document', 'titre', 'description',
            'fichier', 'url_fichier', 'taille',
            'est_image', 'est_pdf',
            'date_upload', 'est_actif'
        ]
        read_only_fields = [
            'id', 'date_upload', 'uploaded_by',
            'uploaded_by_nom', 'taille',
            'url_fichier', 'est_image', 'est_pdf'
        ]

    def get_uploaded_by_nom(self, obj):
        if obj.uploaded_by:
            return (f"Dr {obj.uploaded_by.first_name} "
                    f"{obj.uploaded_by.last_name}")
        return '-'

    def get_url_fichier(self, obj):
        request = self.context.get('request')
        if obj.fichier and request:
            return request.build_absolute_uri(obj.fichier.url)
        return None

    def get_est_image(self, obj):
        return obj.est_image()

    def get_est_pdf(self, obj):
        return obj.est_pdf()
