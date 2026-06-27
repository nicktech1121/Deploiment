// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-portail',
//   imports: [],
//   templateUrl: './portail.html',
//   styleUrl: './portail.scss',
// })
// export class Portail {}
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { MatCardModule } from '@angular/material/card';
// import { MatButtonModule } from '@angular/material/button';
// import { MatIconModule } from '@angular/material/icon';
// import { MatTabsModule } from '@angular/material/tabs';
// import { MatChipsModule } from '@angular/material/chips';
// import { MatDividerModule } from '@angular/material/divider';
// import { MatListModule } from '@angular/material/list';
// import { MatTooltipModule } from '@angular/material/tooltip';
// import { AuthService } from '../../auth/services/auth.service';
// import { Patient } from '../../shared/models/patient.model';

// @Component({
//   selector: 'app-portail',
//   standalone: true,
//   imports: [
//     CommonModule,
//     MatCardModule,
//     MatButtonModule,
//     MatIconModule,
//     MatTabsModule,
//     MatChipsModule,
//     MatDividerModule,
//     MatListModule,
//     MatTooltipModule,
//   ],
//   templateUrl: './portail.html',
//   styleUrls: ['./portail.scss']
// })
// export class Portail implements OnInit {

//   utilisateur: any = null;

//   // Données de test
//   patient: Patient = {
//     id: 1,
//     numero_patient: 'PAT-2025-001',
//     nom: 'Dupont',
//     prenom: 'Jean',
//     date_naissance: '1985-03-15',
//     telephone: '+237 600 000 001',
//     adresse: 'Yaoundé, Bastos',
//     groupe_sanguin: 'O+',
//     anamnese: {
//       diabete: true,
//       hypertension: false,
//       asthme: true,
//       maladies_cardiaques: false,
//       tuberculose: false,
//       vih_sida: false,
//       drepanocytose: false,
//       epilepsie: false,
//       cancer: false,
//       insuffisance_renale: true,
//       autre_maladie: '',
//       diabete_familial: true,
//       cancer_familial: false,
//       hypertension_familiale: true,
//       maladies_cardiaques_familiales: false,
//       allergies: 'Pénicilline, Aspirine',
//       fumeur: true,
//       alcool: false,
//       activite_physique: 'moderee',
//       profession: 'Enseignant',
//       notes_complementaires:
//         'Patient sous metformine depuis 2018.'
//     }
//   };

//   // Historique des accès au dossier
//   historique = [
//     {
//       date: '2025-03-10 09:30',
//       medecin: 'Dr Martin Sophie',
//       etablissement: 'Hôpital Central de Yaoundé',
//       action: 'Consultation dossier'
//     },
//     {
//       date: '2025-01-22 14:15',
//       medecin: 'Dr Mballa Pierre',
//       etablissement: 'Clinique du Plateau',
//       action: 'Ajout consultation'
//     },
//     {
//       date: '2024-12-05 10:00',
//       medecin: 'Dr Martin Sophie',
//       etablissement: 'Hôpital Central de Yaoundé',
//       action: 'Consultation dossier'
//     },
//   ];

//   constructor(
//     private authService: AuthService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.authService.utilisateur$.subscribe(u => {
//       this.utilisateur = u;
//     });
//   }

//   getAllergies(): string[] {
//     if (!this.patient.anamnese?.allergies) return [];
//     return this.patient.anamnese.allergies
//       .split(',')
//       .map(a => a.trim())
//       .filter(a => a.length > 0);
//   }

//   getMaladiesActives(): string[] {
//     if (!this.patient.anamnese) return [];
//     const a = this.patient.anamnese;
//     const maladies: string[] = [];
//     if (a.diabete)             maladies.push('Diabète');
//     if (a.hypertension)        maladies.push('Hypertension');
//     if (a.asthme)              maladies.push('Asthme');
//     if (a.maladies_cardiaques) maladies.push('Cardiaques');
//     if (a.tuberculose)         maladies.push('Tuberculose');
//     if (a.vih_sida)            maladies.push('VIH/SIDA');
//     if (a.drepanocytose)       maladies.push('Drépanocytose');
//     if (a.epilepsie)           maladies.push('Épilepsie');
//     if (a.cancer)              maladies.push('Cancer');
//     if (a.insuffisance_renale) maladies.push('Insuf. rénale');
//     return maladies;
//   }

//   seDeconnecter(): void {
//     this.authService.deconnexion();
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../auth/services/auth.service';
import { UtilisateurService } from '../../shared/services/utilisateur';

@Component({
  selector: 'app-portail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatChipsModule,
    MatDividerModule,
    MatListModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './portail.html',
  styleUrls: ['./portail.scss']
})
export class Portail implements OnInit {

  utilisateur: any = null;
  patient: any = null;
  consultations: any[] = [];
  chargement = true;
  erreur = '';
  historique: any[] = [];
  documents: any[] = [];

  constructor(
    private authService: AuthService,
    private utilisateurService: UtilisateurService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.utilisateur$.subscribe(u => {
      this.utilisateur = u;
    });
    this.chargerMonDossier();
    this.chargerHistorique();
    this.chargerDocuments();
  }

  chargerDocuments(): void {
  if (!this.patient?.id) return;
  this.utilisateurService.getDocumentsPatient(this.patient.id)
    .subscribe({
      next: (data) => { this.documents = data; },
      error: () => { this.documents = []; }
    });
}

getTailleLabel(taille: number): string {
  if (taille < 1024) return `${taille} o`;
  if (taille < 1024*1024) return `${(taille/1024).toFixed(1)} Ko`;
  return `${(taille/(1024*1024)).toFixed(1)} Mo`;
}

  chargerHistorique(): void {
  this.utilisateurService.getMesAcces().subscribe({
    next: (data) => {
      console.log('Historique accès :', data);
      this.historique = data;
    },
    error: (err) => {
      console.error('Erreur historique :', err);
      this.historique = [];
    }
  });
}

  chargerMonDossier(): void {
    this.chargement = true;
    this.erreur = '';

    this.utilisateurService.getMonDossier().subscribe({
      next: (data) => {
        console.log('Mon dossier :', data);
        this.patient = data;

        // Charger les consultations si dossier existe
        if (data.dossier?.id) {
          this.chargerConsultations(data.dossier.id);
        }
        this.chargement = false;
      },
      error: (err) => {
        console.error('Erreur dossier :', err);
        if (err.status === 404) {
          this.erreur = 'Aucun dossier médical trouvé pour votre compte.';
        } else {
          this.erreur = 'Erreur de chargement. Veuillez réessayer.';
        }
        this.chargement = false;
      }
    });
  }

  chargerConsultations(dossierId: number): void {
    // On réutilise le service dossier via HTTP directement
    this.utilisateurService.getConsultationsPatient(dossierId)
      .subscribe({
        next: (data) => {
          this.consultations = data;
        },
        error: () => {
          this.consultations = [];
        }
      });
  }

  getAllergies(): string[] {
    const allergies = this.patient?.anamnese?.allergies
                   || this.patient?.allergies || '';
    if (!allergies) return [];
    return allergies.split(',')
      .map((a: string) => a.trim())
      .filter((a: string) => a.length > 0);
  }

  getMaladiesActives(): string[] {
    const a = this.patient?.anamnese;
    if (!a) return [];
    const maladies: string[] = [];
    if (a.diabete)             maladies.push('Diabète');
    if (a.hypertension)        maladies.push('Hypertension');
    if (a.asthme)              maladies.push('Asthme');
    if (a.maladies_cardiaques) maladies.push('Cardiaques');
    if (a.tuberculose)         maladies.push('Tuberculose');
    if (a.vih_sida)            maladies.push('VIH/SIDA');
    if (a.drepanocytose)       maladies.push('Drépanocytose');
    if (a.epilepsie)           maladies.push('Épilepsie');
    if (a.cancer)              maladies.push('Cancer');
    if (a.insuffisance_renale) maladies.push('Insuf. rénale');
    return maladies;
  }

  getStatutLabel(statut: string): string {
    switch (statut) {
      case 'stable':           return 'Stable';
      case 'critique':         return 'Critique';
      case 'soins_palliatifs': return 'Soins palliatifs';
      default:                 return statut;
    }
  }

  getInitiales(): string {
    if (!this.patient) return '?';
    const p = this.patient.prenom?.charAt(0) || '';
    const n = this.patient.nom?.charAt(0) || '';
    return `${p}${n}`.toUpperCase();
  }

  seDeconnecter(): void {
    this.authService.deconnexion();
  }
}
