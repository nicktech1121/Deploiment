from django.contrib import admin

# Register your models here.

from audit.models import AuditLog


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):

    # Colonnes affichées dans la liste
    list_display = [
        'timestamp',
        'utilisateur',
        'action',
        'ressource',
        'ressource_id',
        'adresse_ip',
        'succes'
    ]

    # Filtres sur la droite
    list_filter = [
        'action',
        'succes',
        'ressource',
        'timestamp'
    ]

    # Barre de recherche
    search_fields = [
        'utilisateur__email',
        'ressource',
        'adresse_ip',
        'details'
    ]

    # Ordre par défaut — plus récent en premier
    ordering = ['-timestamp']

    # Nombre d'entrées par page
    list_per_page = 50

    # Personne ne peut modifier un log d'audit
    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
