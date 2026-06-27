from django.apps import AppConfig


class AuditConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'audit'

    def ready(self):
        """
        Django appelle ready() au démarrage.
        C'est ici qu'on connecte les signals.
        """
        import audit.signals  # noqa: F401
