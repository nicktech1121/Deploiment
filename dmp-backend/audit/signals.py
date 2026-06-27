
from django.db.models.signals import post_save, post_delete, pre_save
from django.contrib.auth.signals import user_logged_in, user_logged_out, user_login_failed
from django.dispatch import receiver
from audit.utils import creer_log
from patients.models import Patient, DossierMedical, DemandePartage
from consultations.models import Consultation, Prescription


# ─── AUTHENTIFICATION ─────────────────────────────────────────────────────────

@receiver(user_logged_in)
def log_connexion(sender, request, user, **kwargs):
    """Enregistre chaque connexion réussie."""
    creer_log(
        utilisateur=user,
        action='CONNEXION',
        ressource='Authentification',
        adresse_ip=request.META.get('REMOTE_ADDR'),
        details={
            'email': user.email,
            'role': user.role
        },
        succes=True
    )


@receiver(user_logged_out)
def log_deconnexion(sender, request, user, **kwargs):
    """Enregistre chaque déconnexion."""
    if user:
        creer_log(
            utilisateur=user,
            action='DECONNEXION',
            ressource='Authentification',
            adresse_ip=request.META.get('REMOTE_ADDR'),
            details={'email': user.email},
            succes=True
        )


@receiver(user_login_failed)
def log_echec_connexion(sender, credentials, request, **kwargs):
    """Enregistre chaque tentative de connexion échouée."""
    creer_log(
        utilisateur=None,
        action='CONNEXION',
        ressource='Authentification',
        adresse_ip=request.META.get('REMOTE_ADDR'),
        details={'email': credentials.get('username', '')},
        succes=False
    )


# ─── PATIENT ──────────────────────────────────────────────────────────────────

@receiver(post_save, sender=Patient)
def log_patient(sender, instance, created, **kwargs):
    """Enregistre la création ou modification d'un patient."""
    creer_log(
        utilisateur=None,   # sera rempli par la vue
        action='CREATION' if created else 'MODIFICATION',
        ressource='Patient',
        ressource_id=instance.id,
        details={
            'numero_patient': instance.numero_patient,
            'operation': 'création' if created else 'modification'
        }
    )


@receiver(post_delete, sender=Patient)
def log_suppression_patient(sender, instance, **kwargs):
    """Enregistre la suppression d'un patient."""
    creer_log(
        utilisateur=None,
        action='SUPPRESSION',
        ressource='Patient',
        ressource_id=instance.id,
        details={'numero_patient': instance.numero_patient}
    )


# ─── DOSSIER MEDICAL ──────────────────────────────────────────────────────────

@receiver(post_save, sender=DossierMedical)
def log_dossier(sender, instance, created, **kwargs):
    """Enregistre la création ou modification d'un dossier."""
    creer_log(
        utilisateur=None,
        action='CREATION' if created else 'MODIFICATION',
        ressource='DossierMedical',
        ressource_id=instance.id,
        details={
            'patient': instance.patient.numero_patient,
            'operation': 'création' if created else 'modification'
        }
    )


# ─── CONSULTATION ─────────────────────────────────────────────────────────────

@receiver(post_save, sender=Consultation)
def log_consultation(sender, instance, created, **kwargs):
    """Enregistre chaque consultation médicale."""
    creer_log(
        utilisateur=None,
        action='CREATION' if created else 'MODIFICATION',
        ressource='Consultation',
        ressource_id=instance.id,
        details={
            'dossier_id': instance.dossier.id,
            'medecin_id': instance.medecin_id,
            'etablissement': str(instance.etablissement)
        }
    )


# ─── PRESCRIPTION ─────────────────────────────────────────────────────────────

@receiver(post_save, sender=Prescription)
def log_prescription(sender, instance, created, **kwargs):
    """Enregistre chaque prescription."""
    creer_log(
        utilisateur=None,
        action='CREATION' if created else 'MODIFICATION',
        ressource='Prescription',
        ressource_id=instance.id,
        details={'consultation_id': instance.consultation.id}
    )


# ─── PARTAGE ──────────────────────────────────────────────────────────────────

@receiver(post_save, sender=DemandePartage)
def log_partage(sender, instance, created, **kwargs):
    """Enregistre les demandes de partage inter-établissement."""
    creer_log(
        utilisateur=instance.demandeur,
        action='PARTAGE',
        ressource='DemandePartage',
        ressource_id=instance.id,
        details={
            'dossier_id': instance.dossier.id,
            'statut': instance.statut,
            'demandeur': str(instance.demandeur)
        }
    )
