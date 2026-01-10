from django.db import models

# Create your models here.
class Prescription(models.Model):
    patient = models.ForeignKey('patients.Patient', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='prescriptions/')
    extracted_data = models.JSONField()  # name, age, disease, drugs, dosage, schedule
    created_at = models.DateTimeField(auto_now_add=True)

class MedicationSchedule(models.Model):
    prescription = models.ForeignKey(Prescription, on_delete=models.CASCADE)
    drug_name = models.CharField(max_length=100)
    dosage = models.CharField(max_length=50)
    time_to_take = models.TimeField()
    created_at = models.DateTimeField(auto_now_add=True)
