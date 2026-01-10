

# Create your views here.
from rest_framework import viewsets
from .models import VideoSession

class VideoSessionViewSet(viewsets.ModelViewSet):
    queryset = VideoSession.objects.all()
