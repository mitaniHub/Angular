import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import jwtDecode from 'jwt-decode';
import { firstValueFrom } from 'rxjs';

interface JwtPayload { sub?: string; name?: string; role?: string | string[]; exp?: number; [k: string]: any }
interface LoginRequest { username: string; password: string }
interface LoginResponse { token: string }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly apiBase = 'http://localhost:5256';

  private readonly tokenSignal = signal<string | null>(typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null);

  token(): string | null { return this.tokenSignal(); }

  isAuthenticated(): boolean {
    const t = this.tokenSignal();
    if (!t) return false;
    try {
      const payload = jwtDecode<JwtPayload>(t);
      if (payload.exp && Date.now() / 1000 > payload.exp) return false;
      return true;
    } catch {
      return false;
    }
  }

  roles = computed<string[]>(() => {
    const t = this.tokenSignal();
    if (!t) return [];
    try {
      const p = jwtDecode<JwtPayload>(t);
      const role = p.role;
      if (!role) return [];
      return Array.isArray(role) ? role : [role];
    } catch { return []; }
  });

  async login(username: string, password: string, returnUrl?: string) {
    const res = await firstValueFrom(
      this.http.post<LoginResponse>(`${this.apiBase}/auth/login`, { username, password } as LoginRequest)
    );
    if (res?.token) {
      if (typeof localStorage !== 'undefined') localStorage.setItem('token', res.token);
      this.tokenSignal.set(res.token);
      await this.router.navigateByUrl(returnUrl || '/');
    }
  }

  logout() {
    if (typeof localStorage !== 'undefined') localStorage.removeItem('token');
    this.tokenSignal.set(null);
    this.router.navigateByUrl('/login');
  }

  hasAnyRole(required: string[]): boolean {
    const roles = this.roles();
    return required.some((r) => roles.includes(r));
  }
}
