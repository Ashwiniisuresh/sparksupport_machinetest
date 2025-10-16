import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private readonly TOKEN_KEY = 'accessToken';
  private isAuthenticatedSignal = signal<boolean>(this.hasToken());
  readonly authState = computed(() => this.isAuthenticatedSignal());

  constructor(private router: Router) {
    this.isAuthenticatedSignal.set(this.hasToken());
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  setToken(token: string): void {
    if (token) {
      localStorage.setItem(this.TOKEN_KEY, token);
      this.isAuthenticatedSignal.set(true);
    }
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

 

  isAuthenticated(): boolean {
    return this.isAuthenticatedSignal();
  }
}