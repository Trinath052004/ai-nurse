from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PatientViewSet, DoctorViewSet

router = DefaultRouter()
router.register(r'doctors', DoctorViewSet)
router.register(r'', PatientViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
