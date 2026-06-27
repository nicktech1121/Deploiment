
from audit.models import AuditLog


def creer_log(utilisateur=None, action='', ressource='',
              ressource_id=None, adresse_ip=None,
              details=None, succes=True):
    """
    Crée une entrée dans le journal d'audit.

    Utilisation :
        creer_log(
            utilisateur=request.user,
            action='LECTURE',
            ressource='DossierMedical',
            ressource_id=dossier.id,
            adresse_ip=get_client_ip(request),
            details={'info': 'consultation depuis hopital B'}
        )
    """
    AuditLog.objects.create(
        utilisateur=utilisateur,
        action=action,
        ressource=ressource,
        ressource_id=ressource_id,
        adresse_ip=adresse_ip,
        details=details or {},
        succes=succes
    )


def get_client_ip(request):
    """
    Récupère la vraie adresse IP du client,
    même derrière un proxy ou Nginx.
    """
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        return x_forwarded_for.split(',')[0].strip()
    return request.META.get('REMOTE_ADDR')
