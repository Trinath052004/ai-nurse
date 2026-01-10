from django.contrib import admin
from .models import Prescription, MedicationSchedule

admin.site.register(Prescription)
admin.site.register(MedicationSchedule)
