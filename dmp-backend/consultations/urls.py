
#from django.urls import path
#from consultations.views import (
 #   ConsultationListView,
  #  PrescriptionListView
#)

#urlpatterns = [
 #   path('',               ConsultationListView.as_view(), name='consultations'),
  #  path('prescriptions/', PrescriptionListView.as_view(), name='prescriptions'),
#]


from django.urls import path
from consultations.views import (
    ConsultationListView,
    PrescriptionListView,
    ajouter_prescription
)

urlpatterns = [
    path('',
         ConsultationListView.as_view(),
         name='consultations'),
    path('prescriptions/',
         PrescriptionListView.as_view(),
         name='prescriptions'),
    path('<int:consultation_id>/prescriptions/',
         ajouter_prescription,
         name='ajouter-prescription'),
]
