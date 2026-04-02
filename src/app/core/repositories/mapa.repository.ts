import { Observable } from 'rxjs';

export interface VectorData {
  latitud: number;
  longitud: number;
  temperatura: number; 
  humedad: number;
  altitud: number;
  lugar: string;     
}

export abstract class MapaRepository {
  abstract guardarDatosBolivia(datos: VectorData): Observable<any>;
}
