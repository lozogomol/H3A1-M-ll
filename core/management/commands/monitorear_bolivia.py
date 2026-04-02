import requests
import time
from django.core.management.base import BaseCommand
from core.models import CapturaClimatica

class Command(BaseCommand):
    help = 'Escaneo nacional de Bolivia por malla de coordenadas'

    def handle(self, *args, **options):
        API_KEY = "9350bc1e2a27af0c161a776609588edc"
        
        LAT_NORTE, LAT_SUR = -9.6, -22.9
        LON_OESTE, LON_ESTE = -69.6, -57.4
        PASO = 0.4 
        
        self.stdout.write(self.style.SUCCESS('Iniciando escaneo de Bolivia...'))
        
        lat = LAT_NORTE
        while lat >= LAT_SUR:
            lon = LON_OESTE
            while lon <= LON_ESTE:
                try:
                    url = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY}&units=metric&lang=es"
                    res = requests.get(url, timeout=5).json()
                    
                    if res.get('cod') == 200:
                        pais = res.get('sys', {}).get('country')
                    
                        if pais == 'BO':
                            nombre_lugar = res.get('name')
                            if not nombre_lugar:
                                nombre_lugar = f"ZONA RURAL [{lat:.2f}, {lon:.2f}]"
                            
                            nombre_final = f"{nombre_lugar.upper()}, BOLIVIA"
                            temp = round(res['main']['temp'])
                            hum = res['main']['humidity']
                            
                        
                            alt = res.get('main', {}).get('grnd_level', 0)

                        
                            CapturaClimatica.objects.create(
                                latitud=lat,
                                longitud=lon,
                                temperatura=temp,
                                humedad=hum,
                                altitud=alt,
                                lugar=nombre_final
                            )
                            self.stdout.write(self.style.SUCCESS(f"REGISTRADO: {nombre_final} | {temp}C | {hum}%"))
                        else:
                            self.stdout.write(self.style.WARNING(f"SALTADO: Fuera de Bolivia ({pais})"))
                    
               
                    time.sleep(0.5)

                except Exception as e:
                    self.stdout.write(self.style.ERROR(f"Error en {lat},{lon}: {str(e)}"))
                
                lon += PASO
            lat -= PASO

        self.stdout.write(self.style.SUCCESS('Escaneo nacional completado correctamente.'))