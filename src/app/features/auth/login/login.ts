import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router'; 
import { FormsModule } from '@angular/forms';
import { LoginUserUseCase } from '../../../core/use-cases/login-user.use-case'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  loginData = {
    email: '',
    password: ''
  };

  constructor(
    private loginUseCase: LoginUserUseCase, 
    private router: Router
  ) {}

  onLogin(): void {
    console.log("Iniciando sesión en Vectorisk...");

    this.loginUseCase.execute(this.loginData).subscribe({
      next: (response: any) => {
        console.log("Respuesta recibida:", response);

        if (response.status === 'success') {
          localStorage.setItem('userName', response.user.nombre);
          localStorage.setItem('userEmail', response.user.email);
          localStorage.setItem('userDepto', response.user.departamento);

          this.router.navigate(['/dashboard']);
        }
      },
      error: (err: any) => {
        console.error("Error en la autenticación:", err);
        const errorMsg = err.error?.error || 'Correo o contraseña incorrectos';
        alert('Error: ' + errorMsg); 
      }
    });
  }
}
