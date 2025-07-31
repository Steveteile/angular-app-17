import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = false;

private baseUrl='https://localhost:44362/api/Login';
  constructor(private http:HttpClient) { }

  login(data:{email:string,password:string}):Observable<any>{
    // return this.http.post(`${this.baseUrl}/login`, data);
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
    return this.loggedIn;
  }
}
