// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class Auth {}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface UtilisateurConnecte {
  id: number;
  email: string;
  nom: string;
  prenom: string;
  role: 'MEDECIN' | 'INFIRMIER' | 'PATIENT' | 'ADMIN' | 'MEDECIN_VISITEUR';
}

@Injectable({ providedIn: 'root' })

export class AuthService {

  private apiUrl = environment.apiUrl;
  private tokenKey = 'dmp_access_token';

  private utilisateurSubject =
    new BehaviorSubject<UtilisateurConnecte | null>(null);
  utilisateur$ = this.utilisateurSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.chargerUtilisateurDepuisToken();
  }

//   connexion(email: string, motDePasse: string): Observable<any> {
//   return this.http.post(`${this.apiUrl}/auth/login/`, {
//     username: email,
//     password: motDePasse
//   }).pipe(
//     tap((response: any) => {
//       localStorage.setItem(this.tokenKey, response.access);
//       localStorage.setItem('dmp_refresh_token', response.refresh);
//       this.chargerUtilisateurDepuisToken();
//     })
//   );
// }
connexion(email: string, motDePasse: string): Observable<any> {
  return this.http.post(`${this.apiUrl}/auth/login/`, {
    username: email,
    password: motDePasse
  }).pipe(
    tap((response: any) => {
      localStorage.setItem(this.tokenKey, response.access);
      localStorage.setItem(
        'dmp_refresh_token', response.refresh
      );
      localStorage.setItem(
        'dmp_user_role', response.user_role || ''
      );
      localStorage.setItem(
        'dmp_totp_configure',
        String(response.totp_configure || false)
      );
      localStorage.setItem(
        'dmp_totp_requis',
        String(response.totp_requis || false)
      );
      this.chargerUtilisateurDepuisToken();
    })
  );
}

  deconnexion(): void {
    localStorage.removeItem(this.tokenKey);
    this.utilisateurSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  estConnecte(): boolean {
    const token = this.getToken();
    if (!token) return false;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return (payload.exp * 1000) > Date.now();
    } catch {
      return false;
    }
  }

  getRole(): string | null {
    return this.utilisateurSubject.value?.role ?? null;
  }

  private chargerUtilisateurDepuisToken(): void {
    const token = this.getToken();
    if (!token) return;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      this.utilisateurSubject.next({
        id:     payload.user_id,
        email:  payload.email  || '',
        nom:    payload.nom    || '',
        prenom: payload.prenom || '',
        role:   payload.role   || 'PATIENT'
      });
    } catch {
      this.deconnexion();
    }
  }
}
