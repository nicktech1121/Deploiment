from django.db import models

# Create your models here.
class Etablissement(models.Model):
    nom = models.CharField(max_length=200)
    ville = models.CharField(max_length=100)
    adresse = models.TextField(blank=True)
    code_hopital = models.CharField(max_length=20, unique=True)
    telephone = models.CharField(max_length=20, blank=True)
    date_creation = models.DateTimeField(auto_now_add=True)
    est_actif = models.BooleanField(default=True)

    class Meta:
        db_table = 'etablissement'
        verbose_name = 'Etablissement'

    def __str__(self):
        return f"{self.nom} ({self.code_hopital})"

