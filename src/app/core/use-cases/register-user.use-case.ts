import { Injectable } from '@angular/core';
import { AuthRepository } from '../repositories/auth.repository';
import { User } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegisterUserUseCase {
  constructor(private authRepository: AuthRepository) {}

  execute(user: User): Observable<any> {
    return this.authRepository.register(user);
  }
}