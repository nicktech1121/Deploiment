from django.contrib import admin

# Register your models here.

from etablissement.models import Etablissement


@admin.register(Etablissement)
class EtablissementAdmin(admin.ModelAdmin):

    list_display = [
        'nom',
        'code_hopital',
        'ville',
        'est_actif',
        'date_creation'
    ]
    list_filter  = ['est_actif', 'ville']
    search_fields = ['nom', 'code_hopital', 'ville']
    ordering     = ['nom']
