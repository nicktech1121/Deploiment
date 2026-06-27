from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser
from etablissement.models import Etablissement

class Utilisateur(AbstractUser):

    ROLE_CHOICES = [
        ('MEDECIN', 'Médecin'),
        ('INFIRMIER', 'Infirmier'),
        ('PATIENT', 'Patient'),
        ('ADMIN', 'Administrateur'),
        ('MEDECIN_VISITEUR', 'Médecin Visiteur'),
    ]

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default='PATIENT'
    )
    etablissement = models.ForeignKey(
        Etablissement,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='utilisateurs'
    )
    telephone = models.CharField(max_length=20, blank=True)
    date_modification = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'utilisateur'
        verbose_name = 'Utilisateur'

    def __str__(self):
        return f"{self.get_full_name()} — {self.role}"
