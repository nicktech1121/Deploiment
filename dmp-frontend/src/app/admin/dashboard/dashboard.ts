// // import { Component } from '@angular/core';

// // @Component({
// //   selector: 'app-dashboard',
// //   imports: [],
// //   templateUrl: './dashboard.html',
// //   styleUrl: './dashboard.scss',
// // })
// // export class Dashboard {}
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { MatCardModule } from '@angular/material/card';
// import { MatButtonModule } from '@angular/material/button';
// import { MatIconModule } from '@angular/material/icon';
// import { MatTableModule } from '@angular/material/table';
// import { MatChipsModule } from '@angular/material/chips';
// import { MatTabsModule } from '@angular/material/tabs';
// import { MatDividerModule } from '@angular/material/divider';
// import { MatTooltipModule } from '@angular/material/tooltip';
// import { MatMenuModule } from '@angular/material/menu';
// import { AuthService } from '../../auth/services/auth.service';
// import { UtilisateurService } from '../../shared/services/utilisateur';


// interface LogAudit {
//   id: number;
//   timestamp: string;
//   utilisateur: string;
//   role: string;
//   action: string;
//   ressource: string;
//   adresse_ip: string;
//   succes: boolean;
// }

// interface Utilisateur {
//   id: number;
//   nom: string;
//   prenom: string;
//   email: string;
//   role: string;
//   etablissement: string;
//   est_actif: boolean;
// }

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [
//     CommonModule,
//     MatCardModule,
//     MatButtonModule,
//     MatIconModule,
//     MatTableModule,
//     MatChipsModule,
//     MatTabsModule,
//     MatDividerModule,
//     MatTooltipModule,
//     MatMenuModule,
//   ],
//   templateUrl: './dashboard.html',
//   styleUrls: ['./dashboard.scss']
// })
// export class Dashboard implements OnInit {

//   admin: any = null;

//   stats = {
//     totalUtilisateurs: 24,
//     totalPatients: 312,
//     connexionsAujourdhui: 18,
//     alertesSecurite: 2,
//   };

//   // Logs d'audit — données de test
//   logs: LogAudit[] = [
//     {
//       id: 1,
//       timestamp: '2025-04-23 08:12',
//       utilisateur: 'dr.martin@hopital.cm',
//       role: 'MEDECIN',
//       action: 'CONNEXION',
//       ressource: 'Authentification',
//       adresse_ip: '192.168.1.10',
//       succes: true
//     },
//     {
//       id: 2,
//       timestamp: '2025-04-23 08:15',
//       utilisateur: 'dr.martin@hopital.cm',
//       role: 'MEDECIN',
//       action: 'LECTURE',
//       ressource: 'DossierMedical',
//       adresse_ip: '192.168.1.10',
//       succes: true
//     },
//     {
//       id: 3,
//       timestamp: '2025-04-23 08:22',
//       utilisateur: 'inconnu',
//       role: '-',
//       action: 'CONNEXION',
//       ressource: 'Authentification',
//       adresse_ip: '41.202.219.55',
//       succes: false
//     },
//     {
//       id: 4,
//       timestamp: '2025-04-23 09:00',
//       utilisateur: 'inf.kamdem@hopital.cm',
//       role: 'INFIRMIER',
//       action: 'LECTURE',
//       ressource: 'Patient',
//       adresse_ip: '192.168.1.15',
//       succes: true
//     },
//     {
//       id: 5,
//       timestamp: '2025-04-23 09:30',
//       utilisateur: 'dr.mballa@clinique.cm',
//       role: 'MEDECIN_VISITEUR',
//       action: 'PARTAGE',
//       ressource: 'DemandePartage',
//       adresse_ip: '10.0.0.8',
//       succes: true
//     },
//   ];

//   // Utilisateurs — données de test
//   utilisateurs: Utilisateur[] = [
//     {
//       id: 1,
//       nom: 'Martin',
//       prenom: 'Sophie',
//       email: 'dr.martin@hopital.cm',
//       role: 'MEDECIN',
//       etablissement: 'Hôpital Central',
//       est_actif: true
//     },
//     {
//       id: 2,
//       nom: 'Kamdem',
//       prenom: 'Sandrine',
//       email: 'inf.kamdem@hopital.cm',
//       role: 'INFIRMIER',
//       etablissement: 'Hôpital Central',
//       est_actif: true
//     },
//     {
//       id: 3,
//       nom: 'Mballa',
//       prenom: 'Pierre',
//       email: 'dr.mballa@clinique.cm',
//       role: 'MEDECIN_VISITEUR',
//       etablissement: 'Clinique du Plateau',
//       est_actif: true
//     },
//     {
//       id: 4,
//       nom: 'Dupont',
//       prenom: 'Jean',
//       email: 'jean.dupont@patient.cm',
//       role: 'PATIENT',
//       etablissement: '-',
//       est_actif: true
//     },
//   ];

//   colonnesLogs = [
//     'timestamp', 'utilisateur', 'role',
//     'action', 'ressource', 'adresse_ip', 'succes'
//   ];

//   colonnesUtilisateurs = [
//     'nom', 'email', 'role', 'etablissement', 'statut', 'actions'
//   ];

//   constructor(
//     private authService: AuthService,
//     private utilisateurService: UtilisateurService,
//     private router: Router
//   ) {}

//   // ngOnInit(): void {
//   //   this.authService.utilisateur$.subscribe(u => {
//   //     this.admin = u;
//   //   });
//   // }
//   ngOnInit(): void {
//   this.authService.utilisateur$.subscribe(u => {
//     this.admin = u;
//   });

//   // getActionColor(action: string): string {
//   //   switch (action) {
//   //     case 'CONNEXION':    return 'primary';
//   //     case 'LECTURE':      return 'accent';
//   //     case 'CREATION':     return 'accent';
//   //     case 'MODIFICATION': return 'accent';
//   //     case 'SUPPRESSION':  return 'warn';
//   //     case 'PARTAGE':      return 'primary';
//   //     default:             return 'primary';
//   //   }
//   // }

//   // getRoleLabel(role: string): string {
//   //   switch (role) {
//   //     case 'MEDECIN':          return 'Médecin';
//   //     case 'INFIRMIER':        return 'Infirmier';
//   //     case 'PATIENT':          return 'Patient';
//   //     case 'ADMIN':            return 'Admin';
//   //     case 'MEDECIN_VISITEUR': return 'Visiteur';
//   //     default:                 return role;
//   //   }
//   // }

//   // seDeconnecter(): void {
//   //   this.authService.deconnexion();
//   // }

//   // toggleStatutUtilisateur(u: Utilisateur): void {
//   //   u.est_actif = !u.est_actif;
//   // }
//    this.utilisateurService.getAuditLogs().subscribe({
//     next: (logs) => {
//       this.logs = logs.map((l: any) => ({
//         id:          l.id,
//         timestamp:   l.timestamp,
//         utilisateur: l.utilisateur_email,
//         role:        l.utilisateur?.role || '-',
//         action:      l.action,
//         ressource:   l.ressource,
//         adresse_ip:  l.adresse_ip || '-',
//         succes:      l.succes
//       }));
//     },
//     error: (err) => console.error('Erreur logs audit :', err)
//   });

//   // Charger les vrais utilisateurs
//   this.utilisateurService.getUtilisateurs().subscribe({
//     next: (users) => {
//       this.utilisateurs = users.map((u: any) => ({
//         id:            u.id,
//         nom:           u.last_name,
//         prenom:        u.first_name,
//         email:         u.email,
//         role:          u.role,
//         etablissement: u.etablissement?.nom || '-',
//         est_actif:     u.is_active
//       }));
//       this.stats.totalUtilisateurs = users.length;
//     },
//     error: (err) => console.error('Erreur utilisateurs :', err)
//   });
// }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../auth/services/auth.service';
import { UtilisateurService } from '../../shared/services/utilisateur';

interface LogAudit {
  id: number;
  timestamp: string;
  utilisateur: string;
  role: string;
  action: string;
  ressource: string;
  adresse_ip: string;
  succes: boolean;
}

interface Utilisateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: string;
  etablissement: string;
  est_actif: boolean;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule,
    MatTabsModule,
    MatDividerModule,
    MatTooltipModule,
    MatMenuModule,
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard implements OnInit {

  admin: any = null;

  stats = {
    totalUtilisateurs: 0,
    totalPatients: 312,
    connexionsAujourdhui: 18,
    alertesSecurite: 2,
  };

  logs: LogAudit[] = [];
  utilisateurs: Utilisateur[] = [];

  colonnesLogs = [
    'timestamp', 'utilisateur', 'role',
    'action', 'ressource', 'adresse_ip', 'succes'
  ];

  colonnesUtilisateurs = [
    'nom', 'role', 'etablissement', 'statut', 'actions'
  ];

  constructor(
    private authService: AuthService,
    private utilisateurService: UtilisateurService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.utilisateur$.subscribe(u => {
      this.admin = u;
    });

    // Charger les logs d'audit
    this.utilisateurService.getAuditLogs().subscribe({
      next: (logs) => {
        this.logs = logs.map((l: any) => ({
          id:          l.id,
          timestamp:   l.timestamp,
          utilisateur: l.utilisateur_email || 'Anonyme',
          role:        l.utilisateur?.role || '-',
          action:      l.action,
          ressource:   l.ressource,
          adresse_ip:  l.adresse_ip || '-',
          succes:      l.succes
        }));
      },
      error: () => {
        // Données de test si backend indisponible
        this.logs = [
          {
            id: 1, timestamp: '2025-04-23 08:12',
            utilisateur: 'dr.martin@hopital.cm',
            role: 'MEDECIN', action: 'CONNEXION',
            ressource: 'Authentification',
            adresse_ip: '192.168.1.10', succes: true
          },
          {
            id: 2, timestamp: '2025-04-23 08:15',
            utilisateur: 'dr.martin@hopital.cm',
            role: 'MEDECIN', action: 'LECTURE',
            ressource: 'DossierMedical',
            adresse_ip: '192.168.1.10', succes: true
          },
          {
            id: 3, timestamp: '2025-04-23 08:22',
            utilisateur: 'inconnu', role: '-',
            action: 'CONNEXION', ressource: 'Authentification',
            adresse_ip: '41.202.219.55', succes: false
          },
        ];
      }
    });

    // Charger les utilisateurs
    this.utilisateurService.getUtilisateurs().subscribe({
      next: (users) => {
        this.utilisateurs = users.map((u: any) => ({
          id:            u.id,
          nom:           u.last_name  || '',
          prenom:        u.first_name || '',
          email:         u.email,
          role:          u.role,
          etablissement: u.etablissement?.nom || '-',
          est_actif:     u.is_active
        }));
        this.stats.totalUtilisateurs = users.length;
      },
      error: () => {
        this.utilisateurs = [
          {
            id: 1, nom: 'Martin', prenom: 'Sophie',
            email: 'dr.martin@hopital.cm', role: 'MEDECIN',
            etablissement: 'Hôpital Central', est_actif: true
          },
          {
            id: 2, nom: 'Kamdem', prenom: 'Sandrine',
            email: 'inf.kamdem@hopital.cm', role: 'INFIRMIER',
            etablissement: 'Hôpital Central', est_actif: true
          },
        ];
        this.stats.totalUtilisateurs = 24;
      }
    });
  }

  getRoleLabel(role: string): string {
    switch (role) {
      case 'MEDECIN':          return 'Médecin';
      case 'INFIRMIER':        return 'Infirmier';
      case 'PATIENT':          return 'Patient';
      case 'ADMIN':            return 'Admin';
      case 'MEDECIN_VISITEUR': return 'Visiteur';
      default:                 return role || '-';
    }
  }

  toggleStatutUtilisateur(u: Utilisateur): void {
    u.est_actif = !u.est_actif;
  }

  seDeconnecter(): void {
    this.authService.deconnexion();
  }
}
