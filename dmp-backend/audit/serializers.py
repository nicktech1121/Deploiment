
from rest_framework import serializers
from audit.models import AuditLog


class AuditLogSerializer(serializers.ModelSerializer):

    utilisateur_email = serializers.SerializerMethodField()

    class Meta:
        model  = AuditLog
        fields = [
            'id', 'utilisateur', 'utilisateur_email',
            'action', 'ressource', 'ressource_id',
            'adresse_ip', 'timestamp', 'details', 'succes'
        ]
        read_only_fields = fields

    def get_utilisateur_email(self, obj):
        return obj.utilisateur.email if obj.utilisateur else 'Anonyme'
