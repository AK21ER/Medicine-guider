from django.urls import path
from .views import MedicineUploadView, MedicineDetailView

urlpatterns = [
    path('upload/', MedicineUploadView.as_view(), name='medicine-upload'),
    path('result/<int:pk>/', MedicineDetailView.as_view(), name='medicine-detail'),
]
