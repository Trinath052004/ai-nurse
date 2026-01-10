

# Create your views here.
from rest_framework import viewsets
from .models import Prescription, MedicationSchedule
from .serializers import PrescriptionSerializer, MedicationScheduleSerializer

class PrescriptionViewSet(viewsets.ModelViewSet):
    queryset = Prescription.objects.all()
    serializer_class = PrescriptionSerializer

class MedicationScheduleViewSet(viewsets.ModelViewSet):
    queryset = MedicationSchedule.objects.all()
    serializer_class = MedicationScheduleSerializer
