// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-login',
//   imports: [],
//   templateUrl: './login.html',
//   styleUrl: './login.scss',
// })
// export class Login {}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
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
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {

  form: FormGroup;
  chargement = false;
  erreur = '';
  motDePasseVisible = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email:      ['', [Validators.required, Validators.email]],
      motDePasse: ['', Validators.required]
    });
  }

  toggleMotDePasse(): void {
    this.motDePasseVisible = !this.motDePasseVisible;
  }

  // seConnecter(): void {
  //   if (this.form.invalid) return;

  //   this.chargement = true;
  //   this.erreur = '';

  //   const { email, motDePasse } = this.form.value;

  //   this.authService.connexion(email, motDePasse).subscribe({
  //     next: () => {
  //       this.chargement = false;
  //       // Redirection selon le rôle
  //       const role = this.authService.getRole();
  //       switch (role) {
  //         case 'MEDECIN':
  //         case 'INFIRMIER':
  //         case 'MEDECIN_VISITEUR':
  //           this.router.navigate(['/medecin']); break;
  //         case 'PATIENT':
  //           this.router.navigate(['/patient']); break;
  //         case 'ADMIN':
  //           this.router.navigate(['/admin']); break;
  //         default:
  //           this.router.navigate(['/login']);
  //       }
  //     },
  //     error: (err) => {
  //       this.chargement = false;
  //       if (err.status === 401) {
  //         this.erreur = 'Email ou mot de passe incorrect.';
  //       } else {
  //         this.erreur = 'Erreur de connexion. Veuillez réessayer.';
  //       }
  //     }
  //   });
  // }
  seConnecter(): void {
  if (this.form.invalid) return;

  this.chargement = true;
  this.erreur = '';

  const { email, motDePasse } = this.form.value;

  this.authService.connexion(email, motDePasse).subscribe({
    next: (response) => {
      this.chargement = false;

      const totpRequis    = response.totp_requis;
      const totpConfigure = response.totp_configure;

      // Patient — pas de TOTP requis
      if (!totpRequis) {
        this.router.navigate(['/patient']);
        return;
      }

      // TOTP requis mais pas encore configuré
      if (totpRequis && !totpConfigure) {
        this.router.navigate(['/totp-setup']);
        return;
      }

      // TOTP requis et déjà configuré
      if (totpRequis && totpConfigure) {
        this.router.navigate(['/totp']);
        return;
      }
    },
    error: (err) => {
      this.chargement = false;
      if (err.status === 401) {
        this.erreur = 'Email ou mot de passe incorrect.';
      } else {
        this.erreur = 'Erreur de connexion. Veuillez réessayer.';
      }
    }
  });
}
}
