from rest_framework import serializers
from .models import Prescription, MedicationSchedule

class MedicationScheduleSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicationSchedule
        fields = '__all__'

class PrescriptionSerializer(serializers.ModelSerializer):
    medications = MedicationScheduleSerializer(many=True, read_only=True)
    
    class Meta:
        model = Prescription
        fields = '__all__'
