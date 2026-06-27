// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-navbar',
//   imports: [],
//   templateUrl: './navbar.html',
//   styleUrl: './navbar.scss',
// })
// export class Navbar {}

// import { Component, OnInit, Input } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { MatIconModule } from '@angular/material/icon';
// import { MatButtonModule } from '@angular/material/button';
// import { MatMenuModule } from '@angular/material/menu';
// import { MatBadgeModule } from '@angular/material/badge';
// import { MatDividerModule } from '@angular/material/divider';
// import { MatTooltipModule } from '@angular/material/tooltip';
// import { AuthService } from '../../auth/services/auth.service';

// @Component({
//   selector: 'app-navbar',
//   standalone: true,
//   imports: [
//     CommonModule,
//     MatIconModule,
//     MatButtonModule,
//     MatMenuModule,
//     MatBadgeModule,
//     MatDividerModule,
//     MatTooltipModule,
//   ],
//   templateUrl: './navbar.html',
//   styleUrls: ['./navbar.scss']
// })
// export class Navbar implements OnInit {

//   @Input() titre = '';
//   @Input() soustitre = '';
//   @Input() afficherBoutonRetour = false;
//   @Input() urlRetour = '/medecin';

//   utilisateur: any = null;
//   demandesEnAttente = 0;

//   constructor(
//     private authService: AuthService,
//     private router: Router
//   ) {}

//   // ngOnInit(): void {
//   //   this.authService.utilisateur$.subscribe(u => {
//   //     this.utilisateur = u;
//   //   });
//   // }
//     ngOnInit(): void {
//   this.authService.utilisateur$.subscribe(u => {
//     this.utilisateur = u;
//     if (u?.role === 'MEDECIN' || u?.role === 'INFIRMIER') {
//       this.chargerDemandesEnAttente();
//     }
//   });
// }

// chargerDemandesEnAttente(): void {
//   // Import du service dans le constructeur
//   // this.dossierService.getDemandesRecues().subscribe(...)
//   // Pour l'instant on laisse à 0
//   // On connectera quand le service sera injecté

// }

//   retour(): void {
//     this.router.navigate([this.urlRetour]);
//   }

//   allerVers(url: string): void {
//     this.router.navigate([url]);
//   }

//   seDeconnecter(): void {
//     this.authService.deconnexion();
//   }

//   getInitiales(): string {
//     if (!this.utilisateur) return '?';
//     const p = this.utilisateur.prenom?.charAt(0) || '';
//     const n = this.utilisateur.nom?.charAt(0) || '';
//     return `${p}${n}`.toUpperCase();
//   }

//   getRoleLabel(): string {
//     switch (this.utilisateur?.role) {
//       case 'MEDECIN':          return 'Médecin';
//       case 'INFIRMIER':        return 'Infirmier';
//       case 'ADMIN':            return 'Administrateur';
//       case 'MEDECIN_VISITEUR': return 'Médecin visiteur';
//       case 'PATIENT':          return 'Patient';
//       default:                 return '';
//     }
//   }
// }


import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../auth/services/auth.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatBadgeModule,
    MatDividerModule,
    MatTooltipModule,
  ],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class Navbar implements OnInit {

  @Input() titre = '';
  @Input() soustitre = '';
  @Input() afficherBoutonRetour = false;
  @Input() urlRetour = '/medecin';

  utilisateur: any = null;
  demandesEnAttente = 0;

  private apiUrl = environment.apiUrl;

  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.authService.utilisateur$.subscribe(u => {
      this.utilisateur = u;
      if (u?.role === 'MEDECIN' ||
          u?.role === 'INFIRMIER' ||
          u?.role === 'MEDECIN_VISITEUR') {
        this.chargerDemandesEnAttente();
      }
    });
  }

  chargerDemandesEnAttente(): void {
    this.http.get<any[]>(`${this.apiUrl}/patients/partage/recus/`)
      .subscribe({
        next: (data) => {
          // Compter uniquement les demandes EN_ATTENTE
          this.demandesEnAttente = data.filter(
            d => d.statut === 'EN_ATTENTE'
          ).length;
        },
        error: () => {
          this.demandesEnAttente = 0;
        }
      });
  }

  retour(): void {
    this.router.navigate([this.urlRetour]);
  }

  allerVers(url: string): void {
    this.router.navigate([url]);
  }

  seDeconnecter(): void {
    this.authService.deconnexion();
  }

  getInitiales(): string {
    if (!this.utilisateur) return '?';
    const p = this.utilisateur.prenom?.charAt(0) || '';
    const n = this.utilisateur.nom?.charAt(0) || '';
    return `${p}${n}`.toUpperCase();
  }

  getRoleLabel(): string {
    switch (this.utilisateur?.role) {
      case 'MEDECIN':          return 'Médecin';
      case 'INFIRMIER':        return 'Infirmier';
      case 'ADMIN':            return 'Administrateur';
      case 'MEDECIN_VISITEUR': return 'Médecin visiteur';
      case 'PATIENT':          return 'Patient';
      default:                 return '';
    }
  }
}
