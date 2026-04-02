export interface VectorData {
  id?: number;
  latitud: number;
  longitud: number;
  temperatura: number;
  humedad: number;
  altitud: number;
  lugar: string;
  fecha_registro?: string; 
}