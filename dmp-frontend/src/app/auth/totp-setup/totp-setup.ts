// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-totp-setup',
//   imports: [],
//   templateUrl: './totp-setup.html',
//   styleUrl: './totp-setup.scss',
// })
// export class TotpSetup {}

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
import { MatStepperModule } from '@angular/material/stepper';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-totp-setup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatStepperModule,
  ],
  templateUrl: './totp-setup.html',
  styleUrls: ['./totp-setup.scss']
})
export class TotpSetup implements OnInit {

  qrCode = '';
  secret = '';
  chargementQr = true;
  chargementVerif = false;
  erreur = '';
  userRole = '';

  form!: FormGroup;

  private apiUrl = environment.apiUrl;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.userRole = localStorage.getItem('dmp_user_role') || '';

    this.form = this.fb.group({
      code: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(6),
        Validators.pattern('^[0-9]{6}$')
      ]]
    });

    this.genererQrCode();
  }

  genererQrCode(): void {
    this.chargementQr = true;
    this.http.get<any>(`${this.apiUrl}/auth/totp/setup/`)
      .subscribe({
        next: (data) => {
          this.qrCode  = data.qr_code;
          this.secret  = data.secret;
          this.chargementQr = false;
        },
        error: () => {
          this.chargementQr = false;
        }
      });
  }

  verifierEtActiver(): void {
    if (this.form.invalid) return;

    this.chargementVerif = true;
    this.erreur = '';

    this.http.post(`${this.apiUrl}/auth/totp/verify/`, {
      code: this.form.value.code
    }).subscribe({
      next: () => {
        this.chargementVerif = false;
        localStorage.removeItem('dmp_totp_configure');

        // TOTP activé — rediriger vers le dashboard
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
        this.chargementVerif = false;
        this.erreur = 'Code incorrect. Réessayez.';
        this.form.reset();
      }
    });
  }

  seDeconnecter(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
