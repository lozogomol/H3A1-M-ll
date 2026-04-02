from django.db import models

class RegistroUsuario(models.Model):
    nombre = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128) 
    departamento = models.CharField(max_length=50) 
    fecha_registro = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Usuario de Sistema"
        verbose_name_plural = "Usuarios Registrados"

    def __str__(self):
        return f"{self.nombre} - {self.email}"

class CapturaClimatica(models.Model):
    latitud = models.FloatField()
    longitud = models.FloatField()
    temperatura = models.FloatField()
    humedad = models.FloatField()
    altitud = models.FloatField()
    lugar = models.CharField(max_length=255) 
    fecha_captura = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Monitoreo Climático"
        verbose_name_plural = "Monitoreos Climáticos"
        ordering = ['-fecha_captura'] 

    def __str__(self):
        return f"Reporte en {self.lugar} ({self.temperatura}°C)"
    