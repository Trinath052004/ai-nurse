from django.db import models

# Create your models here.

class MedicationReminder(models.Model):
    patient = models.ForeignKey('patients.Patient', on_delete=models.CASCADE)
    drug_name = models.CharField(max_length=100)
    dosage = models.CharField(max_length=50)
    time_to_take = models.TimeField()
    is_sent = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
