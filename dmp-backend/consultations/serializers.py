
from rest_framework import serializers
from consultations.models import Consultation, Prescription


class PrescriptionSerializer(serializers.ModelSerializer):

    class Meta:
        model  = Prescription
        fields = [
            'id', 'consultation', 'medicament',
            'posologie', 'instructions',
            'duree_jours', 'date_prescription', 'est_actif'
        ]
        read_only_fields = ['id', 'date_prescription']


class ConsultationSerializer(serializers.ModelSerializer):

    prescriptions     = PrescriptionSerializer(many=True, read_only=True)
    medecin_nom       = serializers.SerializerMethodField()
    etablissement_nom = serializers.SerializerMethodField()

    class Meta:
        model  = Consultation
        fields = [
            'id', 'dossier', 'medecin', 'medecin_nom',
            'etablissement', 'etablissement_nom',
            'date_consultation', 'motif', 'statut',
            'notes_cliniques', 'diagnostic',
            'date_creation', 'prescriptions'
        ]
        read_only_fields = [
            'id', 'date_creation',
            'medecin', 'medecin_nom',
            'etablissement', 'etablissement_nom'
        ]

    def get_medecin_nom(self, obj):
        if obj.medecin:
            return f"Dr {obj.medecin.first_name} {obj.medecin.last_name}"
        return '-'

    def get_etablissement_nom(self, obj):
        if obj.etablissement:
            return obj.etablissement.nom
        return '-'
