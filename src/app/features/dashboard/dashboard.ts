import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  userName: string = '';
  userRol: string = '';
  userDepto: string = '';
  
  isSidebarCollapsed: boolean = false;
  isUserMenuOpen: boolean = false;
  systemTime: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkAuthentication();
    this.loadUserData();
    this.updateSystemTime();
    
    setInterval(() => this.updateSystemTime(), 1000);
  }

  private checkAuthentication(): void {
    const name = localStorage.getItem('userName');
    if (!name) {
      console.warn("ACCESO DENEGADO: Credenciales no encontradas.");
      this.router.navigate(['/']);
    }
  }

  private loadUserData(): void {
    const name = localStorage.getItem('userName');
    const rol = localStorage.getItem('userRol');
    const depto = localStorage.getItem('userDepto');

    this.userName = (name || 'OPERADOR_DESCONOCIDO').toUpperCase();
    this.userRol = (rol || 'ANALISTA_SISTEMA').toUpperCase();
    this.userDepto = (depto || 'BOLIVIA_HQ').toUpperCase();
  }

  private updateSystemTime(): void {
    const now = new Date();
    this.systemTime = now.toLocaleTimeString('es-BO', { hour12: false });
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  logout(): void {
 
    localStorage.clear();
    sessionStorage.clear();
    
   
    this.router.navigate(['/']);
  }
}