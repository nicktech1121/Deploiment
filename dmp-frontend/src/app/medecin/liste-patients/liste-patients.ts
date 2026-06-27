// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-liste-patients',
//   imports: [],
//   templateUrl: './liste-patients.html',
//   styleUrl: './liste-patients.scss',
// })
// export class ListePatients {}

//import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { DossierService } from '../services/dossier';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

interface Patient {
  id: number;
  numero_patient: string;
  nom: string;
  prenom: string;
  date_naissance: string;
  telephone: string;
  groupe_sanguin: string;
  allergies: string;
  est_actif: boolean;
  date_creation: string;
}

@Component({
  selector: 'app-liste-patients',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatMenuModule,
  ],
  templateUrl: './liste-patients.html',
  styleUrls: ['./liste-patients.scss']
})
export class ListePatients implements OnInit {

  patients: Patient[] = [];
  patientsFiltres: Patient[] = [];
  chargement = true;
  recherche = '';

  colonnes = [
    'patient', 'numero', 'groupe_sanguin',
    'telephone', 'date_creation', 'actions'
  ];

  constructor(
    private dossierService: DossierService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.chargerPatients();
  }

  chargerPatients(): void {
    this.chargement = true;
    this.dossierService.getPatients().subscribe({
      next: (data) => {
        console.log('Patients reçus du backend :', data);
        this.patients = data;
        this.patientsFiltres = [...data];
        this.chargement = false;
        this.cdr.detectChanges();
      },
      // error: () => {
      //   // Données de test si backend indisponible
      //   this.patients = [
      //     {
      //       id: 1,
      //       numero_patient: 'PAT-2025-001',
      //       nom: 'Dupont', prenom: 'Jean',
      //       date_naissance: '1985-03-15',
      //       telephone: '+237 600 000 001',
      //       groupe_sanguin: 'O+',
      //       allergies: 'Pénicilline',
      //       est_actif: true,
      //       date_creation: '2025-01-10'
      //     },
      //     {
      //       id: 2,
      //       numero_patient: 'PAT-2025-002',
      //       nom: 'Mballa', prenom: 'Marie',
      //       date_naissance: '1990-07-22',
      //       telephone: '+237 600 000 002',
      //       groupe_sanguin: 'A+',
      //       allergies: '',
      //       est_actif: true,
      //       date_creation: '2025-01-15'
      //     },
      //     {
      //       id: 3,
      //       numero_patient: 'PAT-2025-003',
      //       nom: 'Fotso', prenom: 'Paul',
      //       date_naissance: '1978-11-05',
      //       telephone: '+237 600 000 003',
      //       groupe_sanguin: 'B-',
      //       allergies: 'Aspirine',
      //       est_actif: true,
      //       date_creation: '2025-02-03'
      //     },
      //   ];
      error: (err) => {
      console.error('Erreur API :', err.status, err.message);
      this.chargement = false;

      // Si 401 → token expiré → rediriger vers login
      if (err.status === 401) {
        localStorage.clear();
        this.router.navigate(['/login']);
        return;
      }
        this.patientsFiltres = [...this.patients];
        this.chargement = false;
        this.cdr.detectChanges();
      }
    });
  }

  filtrer(): void {
    const terme = this.recherche.toLowerCase().trim();
    if (!terme) {
      this.patientsFiltres = [...this.patients];
      return;
    }
    this.patientsFiltres = this.patients.filter(p =>
      p.nom.toLowerCase().includes(terme) ||
      p.prenom.toLowerCase().includes(terme) ||
      p.numero_patient.toLowerCase().includes(terme) ||
      p.telephone.includes(terme)
    );
  }

  allerVersDossier(id: number): void {
    this.router.navigate(['/medecin/dossier', id]);
  }

  allerVersNouveauPatient(): void {
    this.router.navigate(['/medecin/nouveau-patient']);
  }

  retourDashboard(): void {
    this.router.navigate(['/medecin']);
  }

  getInitiales(nom: string, prenom: string): string {
    return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
  }

  getAllergies(allergies: string): string[] {
    if (!allergies) return [];
    return allergies.split(',').map(a => a.trim()).filter(a => a.length > 0);
  }

  getAge(dateNaissance: string): number {
    const naissance = new Date(dateNaissance);
    const today = new Date();
    let age = today.getFullYear() - naissance.getFullYear();
    const m = today.getMonth() - naissance.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < naissance.getDate())) {
      age--;
    }
    return age;
  }
}
