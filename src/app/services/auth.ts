import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';

interface User {
  id: string;
  email: string;
  name: string;
}

interface LoginResponse {
  data: {
  access: string;
  user: User;
}}

@Injectable({
  providedIn: 'root'
})
export class loginService {
  private readonly API_URL = 'https://corpbackdev.smartlearnlms.com/users';
  private tokenSignal = signal<string | null>(null);
  private http = inject(HttpClient);

  constructor() {
    this.initializeToken();
  }

  private initializeToken(): void {
    try {
      const storedToken = localStorage.getItem('accessToken');
      if (storedToken) {
        this.tokenSignal.set(storedToken);
      }
    } catch (error) {
      console.error('Error initializing token:', error);
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/login/`, {
      username: email,
      password: password
    }).pipe(
      tap((response: LoginResponse) => {
        if (response.data?.access) {
          this.storeToken(response.data.access);
  
        } else {
          console.error('No access token in response');
        }
      }),
      catchError(error => {
        console.error('Login error:', error);
        return throwError(() => new Error(
          error.error?.message || 'Login failed. Please check your credentials and try again.'
        ));
      })
    );
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.API_URL}/logout/`, {}).pipe(
      tap(() => {
        this.clearStoredData();
        this.tokenSignal.set(null);
      }),
      catchError(error => {
        console.error('Logout error:', error);
        return throwError(() => new Error('Logout failed'));
      })
    );
  }

  isAuthenticated(): boolean {
    const storedToken = localStorage.getItem('accessToken');
    
    const signalToken = this.tokenSignal();
    
    if (storedToken && !signalToken) {
      this.tokenSignal.set(storedToken);
      return true;
    }
    
    if (!storedToken && signalToken) {
      localStorage.setItem('accessToken', signalToken);
      return true;
    }
    
    return !!storedToken && !!signalToken;
  }

  getToken(): string | null {
    const token = this.tokenSignal() || this.getStoredToken();
    console.log('Getting token:', !!token);
    return token;
  }

  private storeToken(token: string): void {
    if (!token) {
      console.error('Attempted to store null/empty token');
      return;
    }
    try {
      localStorage.setItem('accessToken', token);
      this.tokenSignal.set(token);
    
    } catch (error) {
      console.error('Error storing token:', error);
    }
  }

  private getStoredToken(): string | null {
    try {
      return localStorage.getItem('accessToken');
    } catch (error) {
      console.error('Error retrieving token:', error);
      return null;
    }
  }

  private clearStoredData(): void {
    try {
      localStorage.removeItem('accessToken');
      this.tokenSignal.set(null);
      console.log('Cleared stored data:', {
        localStorage: !localStorage.getItem('accessToken'),
        signal: !this.tokenSignal()
      });
    } catch (error) {
      console.error('Error clearing stored data:', error);
    }
  }
}
