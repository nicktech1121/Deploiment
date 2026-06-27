
from rest_framework.permissions import BasePermission


class EstMedecin(BasePermission):
    """Autorise uniquement les médecins."""
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.role in ['MEDECIN', 'MEDECIN_VISITEUR']
        )


class EstInfirmier(BasePermission):
    """Autorise infirmiers et médecins."""
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.role in ['MEDECIN', 'INFIRMIER', 'MEDECIN_VISITEUR']
        )


class EstAdmin(BasePermission):
    """Autorise uniquement les admins."""
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.role == 'ADMIN'
        )


class EstPatient(BasePermission):
    """Autorise uniquement les patients."""
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            request.user.role == 'PATIENT'
        )


class EstProprietaireDossier(BasePermission):
    """
    Un patient ne peut voir que son propre dossier.
    Un médecin peut voir tous les dossiers de son établissement.
    """
    def has_object_permission(self, request, view, obj):
        user = request.user
        if user.role == 'ADMIN':
            return True
        if user.role == 'PATIENT':
            return obj.patient.utilisateur == user
        if user.role in ['MEDECIN', 'INFIRMIER']:
            return obj.etablissement_ref == user.etablissement
        return False
