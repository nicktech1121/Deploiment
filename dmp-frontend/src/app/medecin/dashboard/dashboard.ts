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
// import { MatMenuModule } from '@angular/material/menu';
// import { AuthService } from '../../auth/services/auth.service';
// import { MatDividerModule } from '@angular/material/divider';
// import { MatTooltipModule } from '@angular/material/tooltip';
// import { DossierService } from '../services/dossier';
// interface PatientRecent {
//   id: number;
//   nom: string;
//   prenom: string;
//   numero: string;
//   date: string;
//   motif: string;
//   statut: 'stable' | 'urgent' | 'suivi';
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
//     MatMenuModule,
//     MatDividerModule,   // ← ajouter
//     MatTooltipModule,   // ← ajouter
//   ],
//   templateUrl: './dashboard.html',
//   styleUrls: ['./dashboard.scss']
// })
// export class Dashboard implements OnInit {

//   medecin: any = null;

//   // Statistiques
//   stats = {
//     totalPatients: 124,
//     consultationsAujourdhui: 8,
//     demandesEnAttente: 3,
//     alertes: 2
//   };

//   // Patients récents — données de test
//   // (remplacées par les vraies données du backend plus tard)
//   patientsRecents: PatientRecent[] = [
//     {
//       id: 1,
//       nom: 'Dupont',
//       prenom: 'Jean',
//       numero: 'PAT-2025-001',
//       date: "Aujourd'hui 09:30",
//       motif: 'Contrôle diabète',
//       statut: 'stable'
//     },
//     {
//       id: 2,
//       nom: 'Mballa',
//       prenom: 'Marie',
//       numero: 'PAT-2025-002',
//       date: "Aujourd'hui 10:15",
//       motif: 'Douleurs thoraciques',
//       statut: 'urgent'
//     },
//     {
//       id: 3,
//       nom: 'Fotso',
//       prenom: 'Paul',
//       numero: 'PAT-2025-003',
//       date: "Aujourd'hui 11:00",
//       motif: 'Suivi hypertension',
//       statut: 'suivi'
//     },
//     {
//       id: 4,
//       nom: 'Nguema',
//       prenom: 'Claire',
//       numero: 'PAT-2025-004',
//       date: 'Hier 14:30',
//       motif: 'Consultation générale',
//       statut: 'stable'
//     },
//   ];

//   colonnesTableau = ['patient', 'numero', 'date', 'motif', 'statut', 'actions'];

//   constructor(
//     private authService: AuthService,
//     private dossierService: DossierService,
//     private router: Router
//   ) {}

//   // ngOnInit(): void {
//   //   this.authService.utilisateur$.subscribe(u => {
//   //     this.medecin = u;
//   //   });
//   // }

//   ngOnInit(): void {
//   this.authService.utilisateur$.subscribe(u => {
//     this.medecin = u;
//   });

//   // allerVersNouveauPatient(): void {
//   //   this.router.navigate(['/medecin/nouveau-patient']);
//   // }

//   // allerVersDossier(id: number): void {
//   //   this.router.navigate(['/medecin/dossier', id]);
//   // }

//   // allerVersListePatients(): void {
//   //   this.router.navigate(['/medecin/patients']);
//   // }

//   // seDeconnecter(): void {
//   //   this.authService.deconnexion();
//   // }

//   // getInitiales(nom: string, prenom: string): string {
//   //   return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
//   // }

//   // getCouleurStatut(statut: string): string {
//   //   switch (statut) {
//   //     case 'urgent': return 'warn';
//   //     case 'suivi':  return 'accent';
//   //     default:       return 'primary';
//   //   }
//   // }

//   // getLabelStatut(statut: string): string {
//   //   switch (statut) {
//   //     case 'urgent': return 'Urgent';
//   //     case 'suivi':  return 'En suivi';
//   //     default:       return 'Stable';
//   //   }
//   // }
//   // Charger les vrais patients depuis le backend
//   this.dossierService.getPatients().subscribe({
//     next: (patients) => {
//       // Transformer les données backend en format affichage
//       this.patientsRecents = patients.slice(0, 10).map((p: any) => ({
//         id:     p.id,
//         nom:    p.nom,
//         prenom: p.prenom,
//         numero: p.numero_patient,
//         date:   new Date(p.date_creation).toLocaleDateString('fr-FR'),
//         motif:  'Consultation',
//         statut: 'stable' as const
//       }));
//       this.stats.totalPatients = patients.length;
//     },
//     error: (err) => console.error('Erreur chargement patients :', err)
//   });
// }
// }

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { MatCardModule } from '@angular/material/card';
// import { MatButtonModule } from '@angular/material/button';
// import { MatIconModule } from '@angular/material/icon';
// import { MatTableModule } from '@angular/material/table';
// import { MatChipsModule } from '@angular/material/chips';
// import { MatMenuModule } from '@angular/material/menu';
// import { MatDividerModule } from '@angular/material/divider';
// import { MatTooltipModule } from '@angular/material/tooltip';
// import { AuthService } from '../../auth/services/auth.service';
// import { DossierService } from '../services/dossier';

// interface PatientRecent {
//   id: number;
//   nom: string;
//   prenom: string;
//   numero: string;
//   date: string;
//   motif: string;
//   statut: 'stable' | 'urgent' | 'suivi';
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
//     MatMenuModule,
//     MatDividerModule,
//     MatTooltipModule,
//   ],
//   templateUrl: './dashboard.html',
//   styleUrls: ['./dashboard.scss']
// })
// export class Dashboard implements OnInit {

//   medecin: any = null;

//   stats = {
//     totalPatients: 0,
//     consultationsAujourdhui: 8,
//     demandesEnAttente: 3,
//     alertes: 2
//   };

//   patientsRecents: PatientRecent[] = [];

//   colonnesTableau = [
//     'patient', 'numero', 'date', 'motif', 'statut', 'actions'
//   ];

//   constructor(
//     private authService: AuthService,
//     private dossierService: DossierService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.authService.utilisateur$.subscribe(u => {
//       this.medecin = u;
//     });

//     this.dossierService.getPatients().subscribe({
//       next: (patients) => {
//         this.patientsRecents = patients.slice(0, 10).map((p: any) => ({
//           id:     p.id,
//           nom:    p.nom,
//           prenom: p.prenom,
//           numero: p.numero_patient,
//           date:   new Date(p.date_creation).toLocaleDateString('fr-FR'),
//           motif:  'Consultation',
//           statut: 'stable' as const
//         }));
//         this.stats.totalPatients = patients.length;
//       },
//       error: () => {
//         // Données de test si le backend n'est pas disponible
//         this.patientsRecents = [
//           {
//             id: 1, nom: 'Dupont', prenom: 'Jean',
//             numero: 'PAT-2025-001',
//             date: "Aujourd'hui 09:30",
//             motif: 'Contrôle diabète', statut: 'stable'
//           },
//           {
//             id: 2, nom: 'Mballa', prenom: 'Marie',
//             numero: 'PAT-2025-002',
//             date: "Aujourd'hui 10:15",
//             motif: 'Douleurs thoraciques', statut: 'urgent'
//           },
//           {
//             id: 3, nom: 'Fotso', prenom: 'Paul',
//             numero: 'PAT-2025-003',
//             date: "Aujourd'hui 11:00",
//             motif: 'Suivi hypertension', statut: 'suivi'
//           },
//         ];
//         this.stats.totalPatients = 124;
//       }
//     });
//   }

//   allerVersNouveauPatient(): void {
//     this.router.navigate(['/medecin/nouveau-patient']);
//   }

//   allerVersDossier(id: number): void {
//     this.router.navigate(['/medecin/dossier', id]);
//   }

//   allerVersListePatients(): void {
//     this.router.navigate(['/medecin/patients']);
//   }

//   seDeconnecter(): void {
//     this.authService.deconnexion();
//   }

//   getInitiales(nom: string, prenom: string): string {
//     return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
//   }

//   getLabelStatut(statut: string): string {
//     switch (statut) {
//       case 'urgent': return 'Urgent';
//       case 'suivi':  return 'En suivi';
//       default:       return 'Stable';
//     }
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../auth/services/auth.service';
import { DossierService } from '../services/dossier';

interface PatientRecent {
  id: number;
  nom: string;
  prenom: string;
  numero: string;
  date: string;
  motif: string;
  statut: 'stable' | 'urgent' | 'suivi';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule,
    MatMenuModule,
    MatDividerModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard implements OnInit {

  medecin: any = null;
  chargement = true;

  stats = {
    totalPatients:            0,
    consultationsAujourdhui:  0,
    demandesEnAttente:        0,
    alertes:                  0
  };

  patientsRecents: PatientRecent[] = [];

  colonnesTableau = [
    'patient', 'numero', 'date', 'motif', 'statut', 'actions'
  ];

  constructor(
    private authService: AuthService,
    private dossierService: DossierService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.utilisateur$.subscribe(u => {
      this.medecin = u;
    });

    this.chargerDonnees();
    this.chargerDemandesEnAttente();
  }

  chargerDemandesEnAttente(): void {
  this.dossierService.getDemandesRecues().subscribe({
    next: (data) => {
      this.stats.demandesEnAttente = data.filter(
        (d: any) => d.statut === 'EN_ATTENTE'
      ).length;
    },
    error: () => {}
  });
}

allerVers(url: string): void {
  this.router.navigate([url]);
}

  chargerDonnees(): void {
    this.chargement = true;

    // Charger les patients
    this.dossierService.getPatients().subscribe({
      next: (patients) => {
        this.stats.totalPatients = patients.length;

        // Transformer pour le tableau
        this.patientsRecents = patients
          .slice(0, 10)
          .map((p: any) => ({
            id:     p.id,
            nom:    p.nom,
            prenom: p.prenom,
            numero: p.numero_patient,
            date:   new Date(p.date_creation)
                      .toLocaleDateString('fr-FR'),
            motif:  'Consultation',
            statut: 'stable' as const
          }));

        this.chargement = false;
      },
      error: (err) => {
        console.error('Erreur patients :', err);
        this.chargement = false;
      }
    });

    // Charger les consultations du jour
    this.dossierService.getConsultationsDuJour().subscribe({
      next: (consultations) => {
        this.stats.consultationsAujourdhui = consultations.length;
      },
      error: () => {
        this.stats.consultationsAujourdhui = 0;
      }
    });

    // Charger les demandes de partage en attente
    this.dossierService.getDemandesEnAttente().subscribe({
      next: (demandes) => {
        this.stats.demandesEnAttente = demandes.length;
      },
      error: () => {
        this.stats.demandesEnAttente = 0;
      }
    });
  }

  allerVersNouveauPatient(): void {
    this.router.navigate(['/medecin/nouveau-patient']);
  }

  allerVersDossier(id: number): void {
    this.router.navigate(['/medecin/dossier', id]);
  }

  allerVersListePatients(): void {
    this.router.navigate(['/medecin/patients']);
  }

  seDeconnecter(): void {
    this.authService.deconnexion();
  }

  getInitiales(nom: string, prenom: string): string {
    if (!nom || !prenom) return '?';
    return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
  }

  getLabelStatut(statut: string): string {
    switch (statut) {
      case 'urgent': return 'Urgent';
      case 'suivi':  return 'En suivi';
      default:       return 'Stable';
    }
  }
}
