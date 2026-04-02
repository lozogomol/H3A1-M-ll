from django.contrib import admin
from .models import RegistroUsuario, CapturaClimatica 

@admin.register(RegistroUsuario)
class RegistroUsuarioAdmin(admin.ModelAdmin):
  
    list_display = ('nombre', 'email', 'departamento', 'fecha_registro')
   
    list_filter = ('departamento', 'fecha_registro')

    search_fields = ('nombre', 'email')


@admin.register(CapturaClimatica)
class CapturaClimaticaAdmin(admin.ModelAdmin):
 
    list_display = ('lugar', 'temperatura', 'humedad', 'altitud', 'fecha_captura')
    
    list_filter = ('lugar', 'fecha_captura')
    
    search_fields = ('lugar',)
    
    ordering = ('-fecha_captura',)
    
    readonly_fields = ('fecha_captura',)