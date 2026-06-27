// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-partages',
//   imports: [],
//   templateUrl: './partages.html',
//   styleUrl: './partages.scss',
// })
// export class Partages {}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { Navbar } from '../../shared/navbar/navbar';
import { DossierService } from '../services/dossier';

@Component({
  selector: 'app-partages',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatChipsModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    Navbar,
  ],
  templateUrl: './partages.html',
  styleUrls: ['./partages.scss']
})
export class Partages implements OnInit {

  formulaire!: FormGroup;
  patientTrouve: any = null;
  rechercheEnCours = false;
  erreurRecherche = '';

  demandes: any[] = [];
  chargement = true;

  colonnes = [
    'patient', 'statut', 'date_demande',
    'date_expiration', 'actions'
  ];

  constructor(
    private fb: FormBuilder,
    private dossierService: DossierService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formulaire = this.fb.group({
      numero_patient: ['', Validators.required],
      motif_demande:  ['', Validators.required],
    });

    this.chargerMesDemandes();
  }

  chargerMesDemandes(): void {
    this.chargement = true;
    this.dossierService.getMesDemandesPartage().subscribe({
      next: (data) => {
        this.demandes = data;
        this.chargement = false;
      },
      error: () => {
        this.demandes = [];
        this.chargement = false;
      }
    });
  }

  rechercherPatient(): void {
    const numero = this.formulaire.value.numero_patient?.trim();
    if (!numero) return;

    this.rechercheEnCours = true;
    this.patientTrouve = null;
    this.erreurRecherche = '';

    this.dossierService.rechercherPatient(numero).subscribe({
      next: (data) => {
        this.patientTrouve = data;
        this.rechercheEnCours = false;
      },
      error: (err) => {
        this.erreurRecherche = err.status === 404
          ? 'Aucun patient trouvé avec ce numéro.'
          : 'Erreur lors de la recherche.';
        this.rechercheEnCours = false;
      }
    });
  }

  soumettreDemande(): void {
    if (!this.patientTrouve || !this.formulaire.value.motif_demande) return;

    const data = {
      dossier:       this.patientTrouve.dossier_id,
      motif_demande: this.formulaire.value.motif_demande,
    };

    this.dossierService.creerDemandePartage(data).subscribe({
      next: () => {
        this.snackBar.open(
          'Demande de partage envoyée avec succès.',
          'Fermer',
          { duration: 3000 }
        );
        this.patientTrouve = null;
        this.formulaire.reset();
        this.chargerMesDemandes();
      },
      error: (err) => {
        this.snackBar.open(
          `Erreur : ${JSON.stringify(err.error)}`,
          'Fermer',
          { duration: 4000 }
        );
      }
    });
  }

  // allerVersDossier(dossierId: number): void {
  //   this.router.navigate(['/medecin/dossier', dossierId]);
  // }
    allerVersDossier(demande: any): void {
  // Utiliser l'ID du PATIENT, pas l'ID du dossier
  const patientId = demande.dossier_patient?.id;
  if (patientId) {
    this.router.navigate(['/medecin/dossier', patientId]);
  } else {
    this.snackBar.open(
      'Impossible de trouver le patient lié à ce dossier.',
      'Fermer',
      { duration: 3000 }
    );
  }
}

  getStatutClass(statut: string): string {
    switch (statut) {
      case 'APPROUVE':   return 'badge-success';
      case 'REFUSE':     return 'badge-danger';
      case 'EXPIRE':     return 'badge-warning';
      default:           return 'badge-primary';
    }
  }

  getStatutLabel(statut: string): string {
    switch (statut) {
      case 'EN_ATTENTE': return 'En attente';
      case 'APPROUVE':   return 'Approuvé';
      case 'REFUSE':     return 'Refusé';
      case 'EXPIRE':     return 'Expiré';
      default:           return statut;
    }
  }
}
