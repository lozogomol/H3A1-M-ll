import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { routes } from './app.routes';


import { AuthRepository } from './core/repositories/auth.repository';
import { MapaRepository } from './core/repositories/mapa.repository'; 


import { ApiAuthService } from './infrastructure/services/api-auth.service';
import { MapaService } from './infrastructure/services/mapa.service'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    provideHttpClient(withFetch()), 
    provideAnimationsAsync(),

  
    { 
      provide: AuthRepository, 
      useClass: ApiAuthService 
    },

  
    {
      provide: MapaRepository,
      useClass: MapaService 
    }
  ]
};