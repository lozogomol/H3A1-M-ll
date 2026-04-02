import { Component, AfterViewInit, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapaService } from '../../infrastructure/services/mapa.service';
import { MapboxService } from '../../infrastructure/services/mapbox.service';

@Component({
  selector: 'app-mapa-geografico',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mapa-geografico.html',
  styleUrl: './mapa-geografico.scss'
})
export class MapaGeograficoComponent implements AfterViewInit {
  altitud: number = 0;
  temperatura: number = 0;
  humedad: number = 0;
  lugar: string = "SISTEMA INICIADO";
  climaEstado: string = "ESPERANDO SELECCIÓN";
  mapReady: boolean = false;

  constructor(
    private mapaService: MapaService, 
    private mapboxService: MapboxService, 
    private zone: NgZone
  ) {}

  ngAfterViewInit(): void {
    const mapa = this.mapboxService.inicializarMapa('map-viewport');
    const marcador = new maplibregl.Marker({ color: "#00A86B" });

    mapa.on('load', () => this.zone.run(() => this.mapReady = true));

    mapa.on('click', (e: any) => {
      this.zone.run(() => {
        const { lat, lng } = e.lngLat;
        marcador.setLngLat(e.lngLat).addTo(mapa);
        this.climaEstado = "ESCANEANDO...";

        this.mapaService.obtenerTelemetriaCompleta(lat, lng).subscribe(data => {
          this.temperatura = data.temperatura;
          this.humedad = data.humedad;
          this.altitud = data.altitud;
          this.lugar = data.lugar;
          this.climaEstado = data.descripcion;

          // Guardar automáticamente en el Backend
          this.mapaService.guardarCaptura({
            latitud: lat, longitud: lng,
            temperatura: this.temperatura, humedad: this.humedad,
            altitud: this.altitud, lugar: this.lugar
          }).subscribe();
        });
      });
    });
  }
}
