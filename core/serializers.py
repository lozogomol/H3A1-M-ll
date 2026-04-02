from rest_framework import serializers
from .models import CapturaClimatica, RegistroUsuario

class CapturaClimaticaSerializer(serializers.ModelSerializer):
    class Meta:
        model = CapturaClimatica
        fields = '__all__'

class RegistroUsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = RegistroUsuario
        fields = ['id', 'nombre', 'email', 'departamento']
        