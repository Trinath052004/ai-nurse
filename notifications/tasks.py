from celery import shared_task
from django.utils import timezone
from .models import MedicationReminder

@shared_task
def check_medication_reminders():
    """Check for medications that need to be taken now."""
    current_time = timezone.now().time()
    
    
    # Get reminders that should be sent now
    reminders = MedicationReminder.objects.filter(
        time_to_take=current_time,
        is_sent=False
    )
    
    for reminder in reminders:
        # Send notification (print for now, will use WebSocket later)
        print(f"REMINDER: {reminder.patient.name} - Take {reminder.drug_name} ({reminder.dosage})")
        reminder.is_sent = True
        reminder.save()
