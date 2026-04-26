import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, map, tap, catchError } from 'rxjs/operators';
import { User, AuthResponse } from '../models/user.interface';
import { UserRole } from '../models/enums';
import { Router } from '@angular/router';

// Interface pour simuler une table "users" en localStorage
interface StoredUser {
  id: string;
  email: string;
  password: string; // ⚠️ En clair UNIQUEMENT pour le mock frontend
  firstName: string;
  lastName: string;
  isetId: string;
  role: UserRole;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  private userSubject = new BehaviorSubject<User | null>(null);
  public user$ = this.userSubject.asObservable();

  private readonly DB_KEY = 'iset_mock_users_db';

  constructor() {
    // Restaurer la session au chargement
    const stored = this.getStorageItem('iset_user');
    if (stored) this.userSubject.next(JSON.parse(stored));
  }

  // 🔹 Helpers pour accéder à la "DB" localStorage
  private getDb(): StoredUser[] {
    const data = this.getStorageItem(this.DB_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveDb(users: StoredUser[]): void {
    this.setStorageItem(this.DB_KEY, JSON.stringify(users));
  }

  // 🔐 LOGIN : Retourne les VRAIES données de l'utilisateur inscrit
  login(email: string, password: string): Observable<AuthResponse> {
    return of(null).pipe(
      delay(600),
      map(() => {
        const db = this.getDb();
        const found = db.find(u => u.email === email && u.password === password);
        
        if (!found) {
          throw new Error('Email ou mot de passe incorrect.');
        }

        // Retourner l'objet User avec les vraies données
        const user: User = {
          id: found.id,
          email: found.email,
          firstName: found.firstName,
          lastName: found.lastName,
          isetId: found.isetId,
          role: found.role
        };
        return user;
      }),
      tap(user => {
        // Stocker le token et l'utilisateur connecté
        this.setStorageItem('iset_token', 'mock_token_' + Date.now());
        this.setStorageItem('iset_user', JSON.stringify(user));
        this.userSubject.next(user);
      }),
      map(user => ({ 
        accessToken: 'mock_token_' + Date.now(), 
        user: user as User 
      })),
      catchError(err => throwError(() => err))
    );
  }

  // 📝 REGISTER : Sauvegarde l'utilisateur sans le connecter
  register(userData: any): Observable<{ message: string }> {
    return of(null).pipe(
      delay(800),
      tap(() => {
        const db = this.getDb();
        
        // Vérifier si l'email existe déjà
        if (db.some(u => u.email === userData.email)) {
          throw new Error('Un compte avec cet email existe déjà.');
        }

        // Créer et sauvegarder le nouvel utilisateur
        const newUser: StoredUser = {
          id: String(Date.now()),
          email: userData.email,
          password: userData.password, // Mock uniquement
          firstName: userData.firstName,
          lastName: userData.lastName,
          isetId: userData.isetId?.toLowerCase() || '',
          role: UserRole.STUDENT
        };

        db.push(newUser);
        this.saveDb(db);
      }),
      map(() => ({ message: 'Compte créé avec succès. Veuillez vous connecter.' })),
      catchError(err => throwError(() => err))
    );
  }

  logout(): void {
    this.removeStorageItem('iset_token');
    this.removeStorageItem('iset_user');
    this.userSubject.next(null);
    this.router.navigate(['/home']);
  }

  isAuthenticated(): boolean {
    return !!this.getStorageItem('iset_token');
  }

  isAdmin(): boolean {
    return this.userSubject.value?.role === UserRole.ADMIN;
  }

  getCurrentUser(): User | null {
    return this.userSubject.value;
  }

  // 🔹 Méthodes privées pour localStorage (SSR-safe)
  private getStorageItem(key: string): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    return localStorage.getItem(key);
  }

  private setStorageItem(key: string, value: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem(key, value);
  }

  private removeStorageItem(key: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.removeItem(key);
  }
}