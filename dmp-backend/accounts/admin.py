from django.contrib import admin

# Register your models here.

from django.contrib.auth.admin import UserAdmin
from accounts.models import Utilisateur


@admin.register(Utilisateur)
class UtilisateurAdmin(UserAdmin):

    list_display = [
        'email',
        'get_full_name',
        'role',
        'etablissement',
        'is_active',
        'date_joined'
    ]
    list_filter  = ['role', 'is_active', 'etablissement']
    search_fields = ['email', 'first_name', 'last_name']
    ordering     = ['-date_joined']

    # Ajouter les champs personnalisés au formulaire
    fieldsets = UserAdmin.fieldsets + (
        ('Informations DMP', {
            'fields': ('role', 'etablissement', 'telephone')
        }),
    )
