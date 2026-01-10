from django.db import models

# Create your models here.


class VideoSession(models.Model):
    patient = models.ForeignKey('patients.Patient', on_delete=models.CASCADE)
    session_type = models.CharField(max_length=50)  # 'check-in', 'critical', 'doctor-connect'
    status = models.CharField(max_length=20, default='scheduled')  # scheduled, active, completed
    scheduled_time = models.DateTimeField()
    started_at = models.DateTimeField(null=True, blank=True)
    ended_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
