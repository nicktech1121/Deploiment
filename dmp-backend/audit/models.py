
from django.db import models
from django.conf import settings


class AuditLog(models.Model):

    ACTION_CHOICES = [
        ('CONNEXION',      'Connexion'),
        ('DECONNEXION',    'Déconnexion'),
        ('LECTURE',        'Lecture dossier'),
        ('CREATION',       'Création'),
        ('MODIFICATION',   'Modification'),
        ('SUPPRESSION',    'Suppression'),
        ('PARTAGE',        'Demande de partage'),
        ('ACCES_REFUSE',   'Accès refusé'),
        ('EXPORT',         'Export de données'),
    ]

    utilisateur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='logs'
    )
    action       = models.CharField(max_length=20, choices=ACTION_CHOICES)
    ressource    = models.CharField(max_length=100)
    ressource_id = models.PositiveIntegerField(null=True, blank=True)
    adresse_ip   = models.GenericIPAddressField(null=True, blank=True)
    timestamp    = models.DateTimeField(auto_now_add=True)
    details      = models.JSONField(default=dict, blank=True)
    succes       = models.BooleanField(default=True)

    class Meta:
        db_table     = 'audit_log'
        verbose_name = "Journal d'audit"
        ordering     = ['-timestamp']

    def __str__(self):
        user = self.utilisateur or "Anonyme"
        return f"[{self.timestamp}] {self.action} — {user}"
