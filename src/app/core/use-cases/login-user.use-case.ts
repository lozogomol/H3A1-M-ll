import { Injectable } from '@angular/core';
import { AuthRepository } from '../repositories/auth.repository'; 
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginUserUseCase {
  
  constructor(private authRepository: AuthRepository) {}

  execute(credentials: { email: string; password: string }): Observable<any> {
    
    return this.authRepository.login(credentials);
  }
}
