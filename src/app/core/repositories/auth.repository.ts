import { Observable } from 'rxjs';

export abstract class AuthRepository {
  abstract login(credentials: { email: string; password: string }): Observable<any>;
  abstract register(user: any): Observable<any>;
}