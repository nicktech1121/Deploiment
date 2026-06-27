
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from accounts.views import (
    LoginView,
    deconnexion,
    mon_profil,
    setup_totp,
    verifier_totp,
    UtilisateurListView
)

urlpatterns = [
    path('login/',         LoginView.as_view(),        name='login'),
    path('logout/',        deconnexion,                name='logout'),
    path('refresh/',       TokenRefreshView.as_view(), name='refresh'),
    path('profil/',        mon_profil,                 name='profil'),
    path('totp/setup/',    setup_totp,                 name='totp-setup'),
    path('totp/verify/',   verifier_totp,              name='totp-verify'),
    path('utilisateurs/',  UtilisateurListView.as_view(),
         name='utilisateurs'),
]
