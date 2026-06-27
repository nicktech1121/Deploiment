
#from django.urls import path
#from patients.views import (
 #   PatientListView,
  #  PatientDetailView,
   # DossierDetailView,
   # DemandePartageListView,
   # mon_dossier
#)

#urlpatterns = [
 #   path('',                   PatientListView.as_view(),        name='patients'),
  #  path('mon-dossier/',       mon_dossier,                      name='mon-dossier'),
   # path('<int:pk>/',          PatientDetailView.as_view(),      name='patient-detail'),
   # path('dossiers/<int:pk>/', DossierDetailView.as_view(),      name='dossier-detail'),
   # path('partage/',           DemandePartageListView.as_view(), name='partage'),
#]


from django.urls import path
from patients.views import (
    PatientListView,
    PatientDetailView,
    DossierDetailView,
    DemandePartageListView,
    mon_dossier,
    partage_list,
    partage_recus,
    repondre_partage,
    rechercher_patient,
    documents_patient,
    supprimer_document
)

urlpatterns = [
    path('',
         PatientListView.as_view(),
         name='patients'),
    path('mon-dossier/',
         mon_dossier,
         name='mon-dossier'),
    path('rechercher/',
         rechercher_patient,
         name='rechercher-patient'),
    path('<int:pk>/',
         PatientDetailView.as_view(),
         name='patient-detail'),
    path('dossiers/<int:pk>/',
         DossierDetailView.as_view(),
         name='dossier-detail'),
    path('partage/',
         partage_list,
         name='partage-list'),
    path('partage/recus/',
         partage_recus,
         name='partage-recus'),
    path('partage/<int:pk>/repondre/',
         repondre_partage,
         name='partage-repondre'),
    path('<int:patient_id>/documents/',
         documents_patient,
         name='documents-patient'),
    path('documents/<int:document_id>/',
         supprimer_document,
         name='supprimer-document'),
]
