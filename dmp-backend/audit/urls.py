
from django.urls import path
from audit.views import AuditLogListView, mes_acces

urlpatterns = [
    path('logs/',      AuditLogListView.as_view(), name='audit-logs'),
    path('mes-acces/', mes_acces,                  name='mes-acces'),
]










#from django.urls import path
#from audit.views import AuditLogListView

#urlpatterns = [
 #   path('logs/', AuditLogListView.as_view(), name='audit-logs'),
#]
