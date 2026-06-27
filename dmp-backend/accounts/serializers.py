
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from accounts.models import Utilisateur
from etablissement.models import Etablissement


class CustomTokenObtainSerializer(TokenObtainPairSerializer):
    """
    Surcharge du token JWT pour inclure les infos
    utilisateur directement dans le token.
    Angular les décode pour afficher le nom et le rôle.
    """
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # Champs supplémentaires dans le payload JWT
        token['email']  = user.email
        token['nom']    = user.last_name
        token['prenom'] = user.first_name
        token['role']   = user.role

      
        return token


class UtilisateurSerializer(serializers.ModelSerializer):

    class Meta:
        model  = Utilisateur
        fields = [
            'id', 'email', 'first_name', 'last_name',
            'role', 'etablissement', 'telephone', 'is_active'
        ]
        read_only_fields = ['id']


class UtilisateurCreationSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model  = Utilisateur
        fields = [
            'email', 'first_name', 'last_name',
            'role', 'etablissement', 'telephone', 'password'
        ]

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = Utilisateur(**validated_data)
        user.username = validated_data['email']
        user.set_password(password)
        user.save()
        return user
