from django.contrib import admin 
from django.urls import path
from .views import LoginView, RegisterView, capturar_datos_view, telemetria_proxy_view

urlpatterns = [
    path('admin/', admin.site.urls),
    
    path('api/clima/', telemetria_proxy_view, name='telemetria_proxy'),
    path('api/vectores/capturar/', capturar_datos_view, name='capturar_datos'),
    
    path('api/register/', RegisterView.as_view(), name='register'),
    path('api/login/', LoginView.as_view(), name='login'),
]