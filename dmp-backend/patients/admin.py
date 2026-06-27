from django.contrib import admin

# Register your models here.

from patients.models import Patient, DossierMedical, DemandePartage, Anamnese
#nouveau truc

@admin.register(Anamnese)
class AnamneseAdmin(admin.ModelAdmin):
    list_display = ['patient', 'diabete', 'hypertension',
                    'allergies_patient', 'date_creation']
    search_fields = ['patient__numero_patient']

    def allergies_patient(self, obj):
        return obj.patient.allergies
    allergies_patient.short_description = 'Allergies'
#fin

@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):

    list_display = [
        'numero_patient',
        'groupe_sanguin',
        'est_actif',
        'date_creation'
    ]
    list_filter   = ['groupe_sanguin', 'est_actif']
    search_fields = ['numero_patient']
    ordering      = ['-date_creation']

    # Les colonnes chiffrées ne sont pas affichées
    # directement dans la liste pour des raisons de sécurité
    readonly_fields = ['date_creation', 'date_modification']


@admin.register(DossierMedical)
class DossierMedicalAdmin(admin.ModelAdmin):

    list_display = [
        'id',
        'patient',
        'etablissement_ref',
        'est_actif',
        'date_creation'
    ]
    list_filter   = ['est_actif']
    search_fields = ['patient__numero_patient']
    ordering      = ['-date_creation']


@admin.register(DemandePartage)
class DemandePartageAdmin(admin.ModelAdmin):

    list_display = [
        'id',
        'dossier',
        'demandeur',
        'statut',
        'date_demande',
        'date_expiration'
    ]
    list_filter   = ['statut']
    search_fields = ['demandeur__email']
    ordering      = ['-date_demande']
