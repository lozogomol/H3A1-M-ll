import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MapaService {
  private readonly API_URL = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  obtenerTelemetriaCompleta(lat: number, lon: number): Observable<any> {
    return this.http.get(`${this.API_URL}/clima/?lat=${lat}&lon=${lon}`);
  }

  guardarCaptura(datos: any): Observable<any> {
    return this.http.post(`${this.API_URL}/vectores/capturar/`, datos);
  }
}
