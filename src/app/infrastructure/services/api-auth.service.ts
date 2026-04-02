import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthRepository } from '../../core/repositories/auth.repository';

@Injectable({
  providedIn: 'root'
})
export class ApiAuthService implements AuthRepository { 
  private apiUrl = 'http://127.0.0.1:8000/api'; 

  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }): Observable<any> {
  
    return this.http.post(`${this.apiUrl}/login/`, credentials);
  }

  register(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register/`, user);
  }
}
