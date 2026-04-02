import { Routes } from '@angular/router';
import { Welcome } from './features/home/welcome/welcome';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard'; 
import { MapaGeograficoComponent } from './features/mapa-geografico/mapa-geografico';

export const routes: Routes = [
  { path: '', component: Welcome },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { 
    path: 'dashboard', 
    component: Dashboard, 
    children: [
      { path: 'mapa', component: MapaGeograficoComponent },
      { path: '', redirectTo: 'mapa', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
