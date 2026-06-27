// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-anamnese-form',
//   imports: [],
//   templateUrl: './anamnese-form.html',
//   styleUrl: './anamnese-form.scss',
// })
// export class AnamneseForm {}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatStepperModule } from '@angular/material/stepper';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DossierService } from '../services/dossier';

@Component({
  selector: 'app-anamnese-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatStepperModule,
    MatDividerModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './anamnese-form.html',
  styleUrls: ['./anamnese-form.scss']
})
export class AnamneseForm implements OnInit {

  // Un FormGroup par étape du stepper
  etape1!: FormGroup;  // Identité
  etape2!: FormGroup;  // Maladies chroniques
  etape3!: FormGroup;  // Antécédents + allergies
  etape4!: FormGroup;  // Mode de vie

  chargement = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private dossierService: DossierService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {

    this.etape1 = this.fb.group({
      nom:            ['', Validators.required],
      prenom:         ['', Validators.required],
      date_naissance: ['', Validators.required],
      telephone:      ['', Validators.required],
      adresse:        [''],
      groupe_sanguin: ['INCONNU', Validators.required],
    });

    this.etape2 = this.fb.group({
      diabete:             [false],
      hypertension:        [false],
      asthme:              [false],
      maladies_cardiaques: [false],
      tuberculose:         [false],
      vih_sida:            [false],
      drepanocytose:       [false],
      epilepsie:           [false],
      cancer:              [false],
      insuffisance_renale: [false],
      autre_maladie:       [''],
    });

    this.etape3 = this.fb.group({
      diabete_familial:               [false],
      cancer_familial:                [false],
      hypertension_familiale:         [false],
      maladies_cardiaques_familiales: [false],
      allergies:                      [''],
    });

    this.etape4 = this.fb.group({
      fumeur:                [false],
      alcool:                [false],
      activite_physique:     ['moderee'],
      profession:            [''],
      notes_complementaires: [''],
    });
  }

  soumettre(): void {
    // if (
    //   this.etape1.invalid ||
    //   this.etape2.invalid ||
    //   this.etape3.invalid ||
    //   this.etape4.invalid
    // ) return;

    // this.chargement = true;

    // // Assembler toutes les données
    // const donneesPatient = {
    //   ...this.etape1.value,
    //   anamnese: {
    //     ...this.etape2.value,
    //     ...this.etape3.value,
    //     ...this.etape4.value,
    //   }
    // };

    // console.log('Données patient :', donneesPatient);

    // // Simulation d'envoi — sera remplacé par le vrai service
    // setTimeout(() => {
    //   this.chargement = false;
    //   this.snackBar.open(
    //     'Dossier patient créé avec succès !',
    //     'Fermer',
    //     { duration: 3000, panelClass: 'snack-success' }
    //   );
    //   this.router.navigate(['/medecin/patients']);
    // }, 1500);

  //   if (
  //   this.etape1.invalid ||
  //   this.etape2.invalid ||
  //   this.etape3.invalid ||
  //   this.etape4.invalid
  // ) return;

  // this.chargement = true;

  // // Assembler les données selon le format attendu par Django
  // const donneesPatient = {
  //   numero_patient:  `PAT-${Date.now()}`,
  //   nom:             this.etape1.value.nom,
  //   prenom:          this.etape1.value.prenom,
  //   date_naissance:  this.etape1.value.date_naissance,
  //   telephone:       this.etape1.value.telephone,
  //   adresse:         this.etape1.value.adresse,
  //   groupe_sanguin:  this.etape1.value.groupe_sanguin,
  //   allergies:       this.etape3.value.allergies,
  // };

  // this.dossierService.creerPatient(donneesPatient).subscribe({
  //   next: (patient) => {
  //     this.chargement = false;
  //     this.snackBar.open(
  //       `Dossier créé — N° ${patient.numero_patient}`,
  //       'Fermer',
  //       { duration: 4000 }
  //     );
  //     this.router.navigate(['/medecin/patients']);
  //   },
  //   error: (err) => {
  //     this.chargement = false;
  //     this.snackBar.open(
  //       'Erreur lors de la création du dossier.',
  //       'Fermer',
  //       { duration: 4000 }
  //     );
  //     console.error(err);
  //   }
  // });
  if (
    this.etape1.invalid ||
    this.etape2.invalid ||
    this.etape3.invalid ||
    this.etape4.invalid
  ) return;

  this.chargement = true;

  // Envoyer TOUTES les données dans un seul objet
  const donneesCompletes = {
    // Étape 1 — Identité
    numero_patient:  `PAT-${Date.now()}`,
    nom:             this.etape1.value.nom,
    prenom:          this.etape1.value.prenom,
    date_naissance:  this.etape1.value.date_naissance,
    telephone:       this.etape1.value.telephone,
    adresse:         this.etape1.value.adresse || '',
    groupe_sanguin:  this.etape1.value.groupe_sanguin,

    // Étape 2 — Maladies
    diabete:             this.etape2.value.diabete,
    hypertension:        this.etape2.value.hypertension,
    asthme:              this.etape2.value.asthme,
    maladies_cardiaques: this.etape2.value.maladies_cardiaques,
    tuberculose:         this.etape2.value.tuberculose,
    vih_sida:            this.etape2.value.vih_sida,
    drepanocytose:       this.etape2.value.drepanocytose,
    epilepsie:           this.etape2.value.epilepsie,
    cancer:              this.etape2.value.cancer,
    insuffisance_renale: this.etape2.value.insuffisance_renale,
    autre_maladie:       this.etape2.value.autre_maladie || '',

    // Étape 3 — Antécédents + allergies
    diabete_familial:               this.etape3.value.diabete_familial,
    cancer_familial:                this.etape3.value.cancer_familial,
    hypertension_familiale:         this.etape3.value.hypertension_familiale,
    maladies_cardiaques_familiales: this.etape3.value
                                       .maladies_cardiaques_familiales,
    allergies:                      this.etape3.value.allergies || '',

    // Étape 4 — Mode de vie
    fumeur:                this.etape4.value.fumeur,
    alcool:                this.etape4.value.alcool,
    activite_physique:     this.etape4.value.activite_physique,
    profession:            this.etape4.value.profession || '',
    notes_complementaires: this.etape4.value.notes_complementaires || '',
  };

  console.log('Données envoyées :', donneesCompletes);

  this.dossierService.creerPatient(donneesCompletes).subscribe({
    next: (patient) => {
      this.chargement = false;
      this.snackBar.open(
        `Dossier créé — N° ${patient.numero_patient}`,
        'Fermer',
        { duration: 4000 }
      );
      this.router.navigate(['/medecin/patients']);
    },
    error: (err) => {
      this.chargement = false;
      console.error('Erreur création :', err.error);
      this.snackBar.open(
        'Erreur lors de la création du dossier.',
        'Fermer',
        { duration: 4000 }
      );
    }
  });
  }

  annuler(): void {
    this.router.navigate(['/medecin']);
  }
}
