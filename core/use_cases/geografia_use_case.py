from datetime import datetime

class GeografiaUseCase:
    def __init__(self, repository):
        """
        Recibe un repositorio (Inyección de dependencias) 
        para no depender directamente de la base de datos.
        """
        self.repository = repository

    def ejecutar_captura(self, datos_clima):
        """
        Lógica de negocio: Procesa y guarda la captura de datos de Bolivia.
        """
 
        
        datos_procesados = {
            "latitud": datos_clima.get('latitud'),
            "longitud": datos_clima.get('longitud'),
            "temperatura": datos_clima.get('temperatura'),
            "humedad": datos_clima.get('humedad'),
            "altitud": datos_clima.get('altitud'),
            "lugar": datos_clima.get('lugar'),
            "fecha_registro": datetime.now()
        }

       
        if datos_procesados['latitud'] is None or datos_procesados['longitud'] is None:
            raise ValueError("Las coordenadas son obligatorias para el monitoreo en Bolivia.")

    
        return self.repository.guardar(datos_procesados)