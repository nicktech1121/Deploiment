// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-partages-recus',
//   imports: [],
//   templateUrl: './partages-recus.html',
//   styleUrl: './partages-recus.scss',
// })
// export class PartagesRecus {}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { Navbar } from '../../shared/navbar/navbar';
import { DossierService } from '../services/dossier';

@Component({
  selector: 'app-partages-recus',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    Navbar,
  ],
  templateUrl: './partages-recus.html',
  styleUrls: ['./partages-recus.scss']
})
export class PartagesRecus implements OnInit {

  demandes: any[] = [];
  chargement = true;

  colonnes = [
    'patient', 'demandeur', 'motif',
    'date_demande', 'statut', 'actions'
  ];

  constructor(
    private dossierService: DossierService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.chargerDemandesRecues();
  }

  chargerDemandesRecues(): void {
    this.chargement = true;
    this.dossierService.getDemandesRecues().subscribe({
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

  repondre(id: number, statut: 'APPROUVE' | 'REFUSE'): void {
    this.dossierService.repondrePartage(id, statut).subscribe({
      next: () => {
        const msg = statut === 'APPROUVE'
          ? 'Demande approuvée — accès accordé pour 7 jours.'
          : 'Demande refusée.';
        this.snackBar.open(msg, 'Fermer', { duration: 3000 });
        this.chargerDemandesRecues();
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
