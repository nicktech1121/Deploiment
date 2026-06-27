
from django.db import models
from django.conf import settings
from django.db import connection


class EncryptedField(models.TextField):
    """
    Champ personnalisé qui chiffre avec pgcrypto (AES-256)
    à l'écriture et déchiffre à la lecture automatiquement.
    """

    def from_db_value(self, value, expression, connection):
        """Déchiffre quand Django lit depuis PostgreSQL."""
        if value is None:
            return value
        try:
            key = settings.FIELD_ENCRYPTION_KEY
            with connection.cursor() as cursor:
                cursor.execute(
                    "SELECT pgp_sym_decrypt(%s::bytea, %s)",
                    [bytes.fromhex(value), key]
                )
                result = cursor.fetchone()
                return result[0] if result else value
        except Exception:
            return value

    def get_prep_value(self, value):
        """Chiffre avant que Django écrive dans PostgreSQL."""
        if value is None:
            return value
        try:
            key = settings.FIELD_ENCRYPTION_KEY
            with connection.cursor() as cursor:
                cursor.execute(
                    "SELECT encode(pgp_sym_encrypt(%s, %s), 'hex')",
                    [str(value), key]
                )
                result = cursor.fetchone()
                return result[0] if result else value
        except Exception:
            return value

    def deconstruct(self):
        name, path, args, kwargs = super().deconstruct()
        return name, path, args, kwargs
