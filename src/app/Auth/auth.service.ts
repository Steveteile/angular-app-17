import { HttpClient } from '@angular/common/http';
import { EnvironmentInjector, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { LoginModel } from './login/login.model';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = false; 
  private baseUrl = environment.apiUrl;
  constructor(private http:HttpClient) { }

  login(data: LoginModel): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data).pipe(
      tap((res:any) =>{
        debugger;
        localStorage.setItem('accessToken', res.accessToken);
        localStorage.setItem('refreshToken', res.refreshToken);
        this.loggedIn = true;
      } ));
  }

  logout() {
    this.loggedIn = false;
  }

  isLoggedIn(): boolean {
    debugger;
    const token = localStorage.getItem('accessToken');
    if (!token) return false
    else return true
    // return this.loggedIn;
    // return !!localStorage.getItem('accessToken');
  }
}
