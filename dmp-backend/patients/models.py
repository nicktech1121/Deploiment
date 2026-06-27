
from django.db import models
from core.fields import EncryptedField
from accounts.models import Utilisateur


class Patient(models.Model):

    GROUPE_SANGUIN_CHOICES = [
        ('A+', 'A+'), ('A-', 'A-'),
        ('B+', 'B+'), ('B-', 'B-'),
        ('AB+', 'AB+'), ('AB-', 'AB-'),
        ('O+', 'O+'), ('O-', 'O-'),
        ('INCONNU', 'Inconnu'),
    ]

    numero_patient = models.CharField(max_length=50, unique=True)

    # 🔒 Colonnes chiffrées
    nom             = EncryptedField()
    prenom          = EncryptedField()
    date_naissance  = EncryptedField()
    telephone       = EncryptedField(blank=True)
    adresse         = EncryptedField(blank=True)
    allergies       = EncryptedField(blank=True)

    # Non chiffré
    groupe_sanguin = models.CharField(
        max_length=10,
        choices=GROUPE_SANGUIN_CHOICES,
        default='INCONNU'
    )
    utilisateur = models.OneToOneField(
        Utilisateur,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='profil_patient'
    )
    date_creation     = models.DateTimeField(auto_now_add=True)
    date_modification = models.DateTimeField(auto_now=True)
    est_actif         = models.BooleanField(default=True)

    class Meta:
        db_table   = 'patient'
        verbose_name = 'Patient'

    def __str__(self):
        return f"Patient {self.numero_patient}"

# nouveau truc ajouter
class Anamnese(models.Model):

    patient = models.OneToOneField(
        Patient,
        on_delete=models.CASCADE,
        related_name='anamnese'
    )

    # Maladies chroniques
    diabete             = models.BooleanField(default=False)
    hypertension        = models.BooleanField(default=False)
    asthme              = models.BooleanField(default=False)
    maladies_cardiaques = models.BooleanField(default=False)
    tuberculose         = models.BooleanField(default=False)
    vih_sida            = models.BooleanField(default=False)
    drepanocytose       = models.BooleanField(default=False)
    epilepsie           = models.BooleanField(default=False)
    cancer              = models.BooleanField(default=False)
    insuffisance_renale = models.BooleanField(default=False)
    autre_maladie       = models.CharField(max_length=200, blank=True)

    # Antécédents familiaux
    diabete_familial               = models.BooleanField(default=False)
    cancer_familial                = models.BooleanField(default=False)
    hypertension_familiale         = models.BooleanField(default=False)
    maladies_cardiaques_familiales = models.BooleanField(default=False)

    # Mode de vie
    fumeur             = models.BooleanField(default=False)
    alcool             = models.BooleanField(default=False)
    activite_physique  = models.CharField(
        max_length=10,
        choices=[
            ('aucune',  'Aucune'),
            ('moderee', 'Modérée'),
            ('intense', 'Intense'),
        ],
        default='moderee'
    )
    profession             = models.CharField(max_length=100, blank=True)
    notes_complementaires  = models.TextField(blank=True)

    date_creation     = models.DateTimeField(auto_now_add=True)
    date_modification = models.DateTimeField(auto_now=True)

    class Meta:
        db_table   = 'anamnese'
        verbose_name = 'Anamnèse'

    def __str__(self):
        return f"Anamnèse de {self.patient.numero_patient}"


#fin du nouveau truc
class DossierMedical(models.Model):

    patient = models.OneToOneField(
        Patient,
        on_delete=models.CASCADE,
        related_name='dossier'
    )
    etablissement_ref = models.ForeignKey(
        'etablissement.Etablissement',
        on_delete=models.SET_NULL,
        null=True,
        related_name='dossiers'
    )
    date_creation     = models.DateTimeField(auto_now_add=True)
    date_modification = models.DateTimeField(auto_now=True)
    est_actif         = models.BooleanField(default=True)
    notes_generales   = models.TextField(blank=True)

    class Meta:
        db_table   = 'dossier_medical'
        verbose_name = 'Dossier Médical'

    def __str__(self):
        return f"Dossier de {self.patient.numero_patient}"


class DemandePartage(models.Model):

    STATUT_CHOICES = [
        ('EN_ATTENTE', 'En attente'),
        ('APPROUVE',   'Approuvé'),
        ('REFUSE',     'Refusé'),
        ('EXPIRE',     'Expiré'),
    ]

    dossier   = models.ForeignKey(
        DossierMedical,
        on_delete=models.CASCADE,
        related_name='demandes_partage'
    )
    demandeur = models.ForeignKey(
        Utilisateur,
        on_delete=models.CASCADE,
        related_name='demandes_envoyees'
    )
    statut          = models.CharField(max_length=15, choices=STATUT_CHOICES, default='EN_ATTENTE')
    motif_demande   = models.TextField(blank=True)
    date_demande    = models.DateTimeField(auto_now_add=True)
    date_expiration = models.DateTimeField(null=True, blank=True)
    date_reponse    = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table   = 'demande_partage'
        verbose_name = 'Demande de Partage'

    def __str__(self):
        return f"Partage {self.id} — {self.statut}"
#nouveau truc

def chemin_document(instance, filename):
    """
    Organise les fichiers par patient :
    media/documents/patient_ID/fichier.pdf
    """
    return f'documents/patient_{instance.patient.id}/{filename}'


class DocumentMedical(models.Model):

    TYPE_CHOICES = [
        ('ordonnance',    'Ordonnance'),
        ('compte_rendu',  'Compte-rendu'),
        ('analyse',       'Résultat d\'analyse'),
        ('imagerie',      'Radio / Scanner / IRM'),
        ('certificat',    'Certificat médical'),
        ('autre',         'Autre document'),
    ]

    patient     = models.ForeignKey(
        Patient,
        on_delete=models.CASCADE,
        related_name='documents'
    )
    uploaded_by = models.ForeignKey(
        'accounts.Utilisateur',
        on_delete=models.SET_NULL,
        null=True,
        related_name='documents_uploades'
    )
    type_document = models.CharField(
        max_length=20,
        choices=TYPE_CHOICES,
        default='autre'
    )
    titre       = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    fichier     = models.FileField(upload_to=chemin_document)
    taille      = models.PositiveIntegerField(default=0)
    date_upload = models.DateTimeField(auto_now_add=True)
    est_actif   = models.BooleanField(default=True)

    class Meta:
        db_table     = 'document_medical'
        verbose_name = 'Document médical'
        ordering     = ['-date_upload']

    def __str__(self):
        return f"{self.titre} — {self.patient.numero_patient}"

    def extension(self):
        import os
        _, ext = os.path.splitext(self.fichier.name)
        return ext.lower()

    def est_image(self):
        return self.extension() in ['.jpg', '.jpeg', '.png', '.gif']

    def est_pdf(self):
        return self.extension() == '.pdf'
