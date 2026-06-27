
from django.db import models
from core.fields import EncryptedField
from patients.models import DossierMedical
from accounts.models import Utilisateur
from etablissement.models import Etablissement


class Consultation(models.Model):

    STATUT_CHOICES = [
        ('stable',          'Stable'),
        ('critique',        'Critique'),
        ('soins_palliatifs', 'Soins palliatifs'),
    ]

    dossier = models.ForeignKey(
        DossierMedical,
        on_delete=models.CASCADE,
        related_name='consultations'
    )
    medecin = models.ForeignKey(
        Utilisateur,
        on_delete=models.SET_NULL,
        null=True,
        related_name='consultations_effectuees'
    )
    etablissement = models.ForeignKey(
        Etablissement,
        on_delete=models.SET_NULL,
        null=True,
        related_name='consultations'
    )
    date_consultation = models.DateTimeField()

    # 🔒 Colonnes chiffrées
    motif           = EncryptedField()
    notes_cliniques = EncryptedField(blank=True)
    diagnostic      = EncryptedField(blank=True)

    # Statut du patient après consultation
    statut = models.CharField(
        max_length=20,
        choices=STATUT_CHOICES,
        default='stable'
    )

    date_creation = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table   = 'consultation'
        verbose_name = 'Consultation'
        ordering   = ['-date_consultation']

    def __str__(self):
        return f"Consultation {self.id} — {self.date_consultation}"


class Prescription(models.Model):

    consultation = models.ForeignKey(
        Consultation,
        on_delete=models.CASCADE,
        related_name='prescriptions'
    )

    # 🔒 Colonnes chiffrées
    medicament   = EncryptedField()
    posologie    = EncryptedField()
    instructions = EncryptedField(blank=True)

    duree_jours       = models.PositiveIntegerField(default=7)
    date_prescription = models.DateTimeField(auto_now_add=True)
    est_actif         = models.BooleanField(default=True)

    class Meta:
        db_table   = 'prescription'
        verbose_name = 'Prescription'

    def __str__(self):
        return f"Prescription {self.id}"
