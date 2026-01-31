import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  expiresIn: number;
  tokenType: string; // "Bearer"
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'http://localhost:8080/api/auth';
  private readonly tokenKey = 'access_token';

  register(payload: RegisterRequest): Observable<unknown> {
    console.log('register payload:', payload);
    return this.http.post(`${this.baseUrl}/register`, payload);
  }

  login(payload: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/login`, payload)
      .pipe(
        tap((res) => {
          // 只存 accessToken，简单清晰
          localStorage.setItem(this.tokenKey, res.accessToken);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  me(): Observable<string> {
    // 后端 /api/auth/me 返回 text/plain
    return this.http.get(`${this.baseUrl}/me`, { responseType: 'text' });
  }
}
