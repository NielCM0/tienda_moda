import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { JwtResponse, LoginRequest, ApiResponse } from '../../shared/models/auth.model';
@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private userSubject = new BehaviorSubject<JwtResponse|null>(this.getStoredUser());
  user$ = this.userSubject.asObservable();
  constructor(private http: HttpClient, private router: Router) {}
  login(req: LoginRequest): Observable<ApiResponse<JwtResponse>> {
    return this.http.post<ApiResponse<JwtResponse>>(`${this.apiUrl}/login`, req).pipe(
      tap(res => { if(res.success){ localStorage.setItem('jwt_user', JSON.stringify(res.data)); this.userSubject.next(res.data); } })
    );
  }
  logout() { localStorage.removeItem('jwt_user'); this.userSubject.next(null); this.router.navigate(['/login']); }
  getToken(): string|null { return this.userSubject.value?.token ?? null; }
  getUser(): JwtResponse|null { return this.userSubject.value; }
  isLoggedIn(): boolean { return !!this.userSubject.value; }
  isAdmin(): boolean { return this.userSubject.value?.rol === 'admin'; }
  private getStoredUser(): JwtResponse|null { const s = localStorage.getItem('jwt_user'); return s ? JSON.parse(s) : null; }
}