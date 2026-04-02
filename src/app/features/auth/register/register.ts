import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router'; 
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http'; 
import { RegisterUserUseCase } from '../../../core/use-cases/register-user.use-case';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register implements OnInit {
  selectedDepartamento: string = "";

  userData = {
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  private readonly deptoMap: { [key: string]: string } = {
    'La Paz': 'LP', 'Santa Cruz': 'SC', 'Cochabamba': 'CB',
    'Oruro': 'OR', 'Potosí': 'PT', 'Chuquisaca': 'CH',
    'Tarija': 'TJ', 'Beni': 'BN', 'Pando': 'PN'
  };

  constructor(
    private http: HttpClient, 
    private registerUseCase: RegisterUserUseCase,
    private router: Router 
  ) {}

  ngOnInit(): void {
    this.detectarUbicacion();
  }

  onSubmit(): void {
  
    if (!this.userData.nombre || !this.userData.email || !this.userData.password) {
      alert("Por favor, completa todos los campos obligatorios.");
      return;
    }

   
    const nombreRegex = /^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]+$/;
    if (!nombreRegex.test(this.userData.nombre)) {
      alert("El nombre no debe contener números ni caracteres especiales.");
      return;
    }

   
    if (!this.userData.email.includes('@')) {
      alert("Introduce un correo electrónico válido (debe incluir @).");
      return;
    }

  
    if (this.userData.password !== this.userData.confirmPassword) {
      alert("Las contraseñas no coinciden. Verifica e intenta de nuevo.");
      return;
    }


    const newUser: User = {
      nombre: this.userData.nombre,
      email: this.userData.email,
      password: this.userData.password,
      departamento: this.selectedDepartamento
    };

    console.log("Validaciones aprobadas. Registrando en Vectorisk...");

    this.registerUseCase.execute(newUser).subscribe({
      next: (response) => {
        console.log("Registro exitoso:", response);
        localStorage.setItem('userName', newUser.nombre);
        this.router.navigate(['/dashboard']); 
      },
      error: (err) => {
        console.error("Error en el servidor:", err);
        alert("Error al registrar: " + (err.error?.message || "Servidor no disponible"));
      }
    });
  }

  detectarUbicacion(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.obtenerNombreDepartamento(position.coords.latitude, position.coords.longitude);
        },
        (error) => console.warn("Ubicación denegada")
      );
    }
  }

  private obtenerNombreDepartamento(lat: number, lon: number): void {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
    this.http.get<any>(url).subscribe({
      next: (data) => {
        const nombreEstado = data.address.state; 
        if (nombreEstado && this.deptoMap[nombreEstado]) {
          this.selectedDepartamento = this.deptoMap[nombreEstado];
        }
      }
    });
  }
}
