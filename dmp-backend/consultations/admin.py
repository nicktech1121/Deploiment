from django.contrib import admin

# Register your models here.

from consultations.models import Consultation, Prescription


@admin.register(Consultation)
class ConsultationAdmin(admin.ModelAdmin):

    list_display = [
        'id',
        'dossier',
        'medecin',
        'etablissement',
        'date_consultation'
    ]
    list_filter   = ['etablissement', 'date_consultation']
    search_fields = ['medecin__email', 'dossier__patient__numero_patient']
    ordering      = ['-date_consultation']
    readonly_fields = ['date_creation']


@admin.register(Prescription)
class PrescriptionAdmin(admin.ModelAdmin):

    list_display = [
        'id',
        'consultation',
        'duree_jours',
        'est_actif',
        'date_prescription'
    ]
    list_filter   = ['est_actif']
    ordering      = ['-date_prescription']
