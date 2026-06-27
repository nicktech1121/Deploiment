// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-totp',
//   imports: [],
//   templateUrl: './totp.html',
//   styleUrl: './totp.scss',
// })
// export class Totp {}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder,
         FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-totp',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './totp.html',
  styleUrls: ['./totp.scss']
})
export class Totp implements OnInit {

  form!: FormGroup;
  chargement = false;
  erreur = '';
  userRole = '';
  totpConfigure = false;

  private apiUrl = environment.apiUrl;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    // Récupérer les infos stockées après le login
    this.userRole = localStorage.getItem('dmp_user_role') || '';
    this.totpConfigure =
      localStorage.getItem('dmp_totp_configure') === 'true';

    // Si TOTP pas encore configuré → aller sur setup
    if (!this.totpConfigure) {
      this.router.navigate(['/totp-setup']);
      return;
    }

    this.form = this.fb.group({
      code: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(6),
        Validators.pattern('^[0-9]{6}$')
      ]]
    });
  }

  verifier(): void {
    if (this.form.invalid) return;

    this.chargement = true;
    this.erreur = '';

    this.http.post(`${this.apiUrl}/auth/totp/verify/`, {
      code: this.form.value.code
    }).subscribe({
      next: () => {
        this.chargement = false;
        // Nettoyer les données temporaires
        localStorage.removeItem('dmp_totp_configure');

        // Rediriger selon le rôle
        switch (this.userRole) {
          case 'MEDECIN':
          case 'INFIRMIER':
          case 'MEDECIN_VISITEUR':
            this.router.navigate(['/medecin']); break;
          case 'PATIENT':
            this.router.navigate(['/patient']); break;
          case 'ADMIN':
            this.router.navigate(['/admin']); break;
          default:
            this.router.navigate(['/login']);
        }
      },
      error: () => {
        this.chargement = false;
        this.erreur = 'Code incorrect ou expiré. Réessayez.';
        this.form.reset();
      }
    });
  }

  seDeconnecter(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
