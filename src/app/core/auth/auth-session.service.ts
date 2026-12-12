import { Injectable } from '@angular/core';
import { AuthResponse, AuthUser } from '../../features/auth/models/auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthSessionService {
  private readonly storageKey = 'doseday.session';

  saveSession(session: AuthResponse): void {
    localStorage.setItem(this.storageKey, JSON.stringify(session));
  }

  getToken(): string | null {
    const session = this.getSession();

    if (!session) {
      return null;
    }

    if (new Date(session.expiresAt).getTime() <= Date.now()) {
      this.clearSession();
      return null;
    }

    return session.token;
  }

  getUser(): AuthUser | null {
    return this.getSession()?.user ?? null;
  }

  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }

  clearSession(): void {
    localStorage.removeItem(this.storageKey);
  }

  private getSession(): AuthResponse | null {
    const storedSession = localStorage.getItem(this.storageKey);

    if (!storedSession) {
      return null;
    }

    try {
      return JSON.parse(storedSession) as AuthResponse;
    } catch {
      this.clearSession();
      return null;
    }
  }
}
