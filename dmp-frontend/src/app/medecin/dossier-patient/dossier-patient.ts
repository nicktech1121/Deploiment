// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-dossier-patient',
//   imports: [],
//   templateUrl: './dossier-patient.html',
//   styleUrl: './dossier-patient.scss',
// })
// export class DossierPatient {}
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute, Router } from '@angular/router';
// import { MatCardModule } from '@angular/material/card';
// import { MatButtonModule } from '@angular/material/button';
// import { MatIconModule } from '@angular/material/icon';
// import { MatTabsModule } from '@angular/material/tabs';
// import { MatChipsModule } from '@angular/material/chips';
// import { MatDividerModule } from '@angular/material/divider';
// import { MatTableModule } from '@angular/material/table';
// import { MatTooltipModule } from '@angular/material/tooltip';
// import { Patient, Anamnese } from '../../shared/models/patient.model';

// @Component({
//   selector: 'app-dossier-patient',
//   standalone: true,
//   imports: [
//     CommonModule,
//     MatCardModule,
//     MatButtonModule,
//     MatIconModule,
//     MatTabsModule,
//     MatChipsModule,
//     MatDividerModule,
//     MatTableModule,
//     MatTooltipModule,
//   ],
//   templateUrl: './dossier-patient.html',
//   styleUrls: ['./dossier-patient.scss']
// })
// export class DossierPatient implements OnInit {

//   patientId!: number;

//   // Données de test — remplacées par le vrai service plus tard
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
//       notes_complementaires: 'Patient sous metformine depuis 2018. Suivi néphrologue tous les 6 mois.'
//     }
//   };

//   consultations = [
//     {
//       id: 1,
//       date: '2025-03-10',
//       medecin: 'Dr Martin Sophie',
//       motif: 'Contrôle diabète',
//       diagnostic: 'Glycémie stable',
//       etablissement: 'Hôpital Central'
//     },
//     {
//       id: 2,
//       date: '2025-01-22',
//       medecin: 'Dr Martin Sophie',
//       motif: 'Douleurs lombaires',
//       diagnostic: 'Lombalgie chronique',
//       etablissement: 'Hôpital Central'
//     },
//   ];

//   colonnesConsultations = ['date', 'medecin', 'motif', 'diagnostic', 'actions'];

//   constructor(
//     private route: ActivatedRoute,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.patientId = Number(this.route.snapshot.paramMap.get('id'));
//   }

//   getInitiales(): string {
//     return `${this.patient.prenom.charAt(0)}${this.patient.nom.charAt(0)}`.toUpperCase();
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
//     if (a.autre_maladie)       maladies.push(a.autre_maladie);
//     return maladies;
//   }

//   getAllergies(): string[] {
//     if (!this.patient.anamnese?.allergies) return [];
//     return this.patient.anamnese.allergies
//       .split(',')
//       .map(a => a.trim())
//       .filter(a => a.length > 0);
//   }

//   getActiviteLabel(): string {
//     switch (this.patient.anamnese?.activite_physique) {
//       case 'aucune':  return 'Aucune';
//       case 'moderee': return 'Modérée';
//       case 'intense': return 'Intense';
//       default:        return '-';
//     }
//   }

//   nouvelleConsultation(): void {
//     console.log('Nouvelle consultation pour patient', this.patientId);
//   }

//   retourDashboard(): void {
//     this.router.navigate(['/medecin']);
//   }
// }

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute, Router } from '@angular/router';
// import { MatCardModule } from '@angular/material/card';
// import { MatButtonModule } from '@angular/material/button';
// import { MatIconModule } from '@angular/material/icon';
// import { MatTabsModule } from '@angular/material/tabs';
// import { MatChipsModule } from '@angular/material/chips';
// import { MatDividerModule } from '@angular/material/divider';
// import { MatTableModule } from '@angular/material/table';
// import { MatTooltipModule } from '@angular/material/tooltip';
// import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
// import { MatDialogModule } from '@angular/material/dialog';
// import { DossierService } from '../services/dossier';
// import { Patient } from '../../shared/models/patient.model';

// @Component({
//   selector: 'app-dossier-patient',
//   standalone: true,
//   imports: [
//     CommonModule,
//     ReactiveFormsModule,
//     MatCardModule,
//     MatButtonModule,
//     MatIconModule,
//     MatTabsModule,
//     MatChipsModule,
//     MatDividerModule,
//     MatTableModule,
//     MatTooltipModule,
//     MatProgressSpinnerModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatSnackBarModule,
//     MatDialogModule,
//   ],
//   templateUrl: './dossier-patient.html',
//   styleUrls: ['./dossier-patient.scss']
// })
// export class DossierPatient implements OnInit {

//   patientId!: number;
//   chargement = true;
//   afficherFormulaireConsultation = false;
//   formulaireConsultation!: FormGroup;

//   patient: Patient = {
//     id: 0,
//     numero_patient: '',
//     nom: '',
//     prenom: '',
//     date_naissance: '',
//     telephone: '',
//     adresse: '',
//     groupe_sanguin: '',
//   };

//   consultations: any[] = [];
//   colonnesConsultations = [
//     'date', 'medecin', 'motif', 'diagnostic', 'actions'
//   ];

//   constructor(
//     private route: ActivatedRoute,
//     private router: Router,
//     private dossierService: DossierService,
//     private fb: FormBuilder,
//     private snackBar: MatSnackBar
//   ) {}

//   ngOnInit(): void {
//     this.patientId = Number(this.route.snapshot.paramMap.get('id'));

//     this.formulaireConsultation = this.fb.group({
//       date_consultation: [
//         new Date().toISOString().substring(0, 16),
//         Validators.required
//       ],
//       motif:          ['', Validators.required],
//       notes_cliniques: [''],
//       diagnostic:     [''],
//       statut:          ['stable', Validators.required],
//     });

//     this.chargerPatient();
//   }

//   chargerPatient(): void {
//     // this.chargement = true;

//     // this.dossierService.getPatient(this.patientId).subscribe({
//     //   next: (data) => {
//     //     console.log('Patient chargé :', data);
//     //     this.patient = data;
//     //     this.chargement = false;

//     //     // Charger les consultations si un dossier existe
//     //     if (data.dossier?.id) {
//     //       this.chargerConsultations(data.dossier.id);
//     //     }
//     //   },
//     //   error: (err) => {
//     //     console.error('Erreur chargement patient :', err);
//     //     this.chargement = false;
//     //   }
//     // });
//     this.chargement = true;

//   this.dossierService.getPatient(this.patientId).subscribe({
//     next: (data) => {
//       console.log('Patient chargé :', data);

//       // Mapper les champs directs vers l'anamnèse
//       this.patient = {
//         ...data,
//         anamnese: data.anamnese || {
//           // Si pas d'anamnèse séparée, construire depuis les champs patient
//           diabete:                       false,
//           hypertension:                  false,
//           asthme:                        false,
//           maladies_cardiaques:           false,
//           tuberculose:                   false,
//           vih_sida:                      false,
//           drepanocytose:                 false,
//           epilepsie:                     false,
//           cancer:                        false,
//           insuffisance_renale:           false,
//           autre_maladie:                 '',
//           diabete_familial:              false,
//           cancer_familial:               false,
//           hypertension_familiale:        false,
//           maladies_cardiaques_familiales:false,
//           allergies:                     data.allergies || '',
//           fumeur:                        false,
//           alcool:                        false,
//           activite_physique:             'moderee' as const,
//           profession:                    '',
//           notes_complementaires:         data.notes_generales || ''
//         }
//       };

//       this.chargement = false;

//       // Charger les consultations
//       if (data.dossier?.id) {
//         this.chargerConsultations(data.dossier.id);
//       }
//     },
//     error: (err) => {
//       console.error('Erreur :', err);
//       this.chargement = false;
//     }
//   });
//   }

//   chargerConsultations(dossierId: number): void {
//     this.dossierService.getConsultations(dossierId).subscribe({
//       next: (data) => {
//         this.consultations = data;
//       },
//       error: (err) => {
//         console.error('Erreur consultations :', err);
//         this.consultations = [];
//       }
//     });
//   }

//   getInitiales(): string {
//     if (!this.patient.prenom || !this.patient.nom) return '?';
//     return `${this.patient.prenom.charAt(0)}${this.patient.nom.charAt(0)}`
//       .toUpperCase();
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

//   getAllergies(): string[] {
//     if (!this.patient.anamnese?.allergies &&
//         !this.patient.allergies) return [];
//     const allergies = this.patient.anamnese?.allergies ||
//                       this.patient.allergies || '';
//     return allergies.split(',')
//       .map((a: string) => a.trim())
//       .filter((a: string) => a.length > 0);
//   }

//   getActiviteLabel(): string {
//     switch (this.patient.anamnese?.activite_physique) {
//       case 'aucune':  return 'Aucune';
//       case 'moderee': return 'Modérée';
//       case 'intense': return 'Intense';
//       default:        return '-';
//     }
//   }

//   nouvelleConsultation(): void {
//     this.afficherFormulaireConsultation = true;
//   }

//   annulerConsultation(): void {
//     this.afficherFormulaireConsultation = false;
//     this.formulaireConsultation.reset();
//   }

//   soumettreConsultation(): void {
//     // if (this.formulaireConsultation.invalid) return;
//     // const dossierId = (this.patient as any).dossier?.id
//     //                 || (this.patient as any).dossier;
//     // const donneesConsultation = {
//     //   dossier:          this.patient.id,
//     //   date_consultation: this.formulaireConsultation
//     //                        .value.date_consultation,
//     //   motif:            this.formulaireConsultation.value.motif,
//     //   notes_cliniques:  this.formulaireConsultation
//     //                        .value.notes_cliniques,
//     //   diagnostic:       this.formulaireConsultation.value.diagnostic,
//     // };

//     // this.dossierService.creerConsultation(donneesConsultation)
//     //   .subscribe({
//     //     next: (data) => {
//     //       console.log('Consultation créée :', data);
//     //       this.snackBar.open(
//     //         'Consultation enregistrée avec succès',
//     //         'Fermer',
//     //         { duration: 3000 }
//     //       );
//     //       this.afficherFormulaireConsultation = false;
//     //       this.formulaireConsultation.reset();
//     //       // Recharger les consultations
//     //       // if (this.patient.id) {
//     //       //   this.chargerConsultations(this.patient.id);
//     //       // }
//     //       if (dossierId) {
//     //       this.chargerConsultations(dossierId);
//     //     }
//     //     },
//     //     error: (err) => {
//     //       console.error('Erreur création consultation :', err);
//     //       this.snackBar.open(
//     //         'Erreur lors de l\'enregistrement',
//     //         'Fermer',
//     //         { duration: 3000 }
//     //       );
//     //     }
//     //   });
//     if (this.formulaireConsultation.invalid) return;

//   // Récupérer l'ID du dossier médical depuis le patient
//   const dossierId = (this.patient as any).dossier?.id;

//   if (!dossierId) {
//     this.snackBar.open(
//       'Aucun dossier médical trouvé pour ce patient.',
//       'Fermer',
//       { duration: 4000 }
//     );
//     return;
//   }

//   const donneesConsultation = {
//     dossier:           dossierId,
//     date_consultation: this.formulaireConsultation
//                           .value.date_consultation,
//     motif:             this.formulaireConsultation.value.motif,
//     notes_cliniques:   this.formulaireConsultation
//                           .value.notes_cliniques || '',
//     diagnostic:        this.formulaireConsultation
//                           .value.diagnostic || '',
//     statut:            this.formulaireConsultation.value.statut,
//   };

//   console.log('Données envoyées :', donneesConsultation);

//   this.dossierService.creerConsultation(donneesConsultation)
//     .subscribe({
//       next: (data) => {
//         console.log('Consultation créée :', data);
//         this.snackBar.open(
//           'Consultation enregistrée avec succès',
//           'Fermer',
//           { duration: 3000 }
//         );
//         this.afficherFormulaireConsultation = false;
//         this.formulaireConsultation.reset();
//         this.chargerConsultations(dossierId);
//       },
//       error: (err) => {
//         console.error('Erreur :', err.status, err.error);
//         this.snackBar.open(
//           `Erreur ${err.status} : ${JSON.stringify(err.error)}`,
//           'Fermer',
//           { duration: 5000 }
//         );
//       }
//     });
//   }

//   retourDashboard(): void {
//     this.router.navigate(['/medecin']);
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { DossierService } from '../services/dossier';
import { Patient } from '../../shared/models/patient.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dossier-patient',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatChipsModule,
    MatDividerModule,
    MatTableModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
  ],
  templateUrl: './dossier-patient.html',
  styleUrls: ['./dossier-patient.scss']
})
export class DossierPatient implements OnInit {

  patientId!: number;
  chargement = true;
  afficherFormulaireConsultation = false;
  consultationSelectionnee: any = null;
  formulaireConsultation!: FormGroup;
  // Variables prescriptions
  afficherFormulairePrescription = false;
  formulairePrescription!: FormGroup;
  consultationPourPrescription: any = null;

  patient: Patient = {
    id: 0,
    numero_patient: '',
    nom: '',
    prenom: '',
    date_naissance: '',
    telephone: '',
    adresse: '',
    groupe_sanguin: '',
  };

  documents: any[] = [];
  chargementDocs = false;
  afficherFormulaireDoc = false;
  uploadEnCours = false;
  fichierSelectionne: File | null = null;
  typeDocument = 'autre';
  titreDocument = '';
  descriptionDocument = '';
  typesDocument = [
  { value: 'ordonnance',   label: 'Ordonnance' },
  { value: 'compte_rendu', label: 'Compte-rendu' },
  { value: 'analyse',      label: 'Résultat d\'analyse' },
  { value: 'imagerie',     label: 'Radio / Scanner / IRM' },
  { value: 'certificat',   label: 'Certificat médical' },
  { value: 'autre',        label: 'Autre document' },
];
  chargerDocuments(): void {
  this.chargementDocs = true;
  this.dossierService.getDocuments(this.patientId).subscribe({
    next: (data) => {
      this.documents = data;
      this.chargementDocs = false;
    },
    error: () => {
      this.documents = [];
      this.chargementDocs = false;
    }
  });
}

onFichierSelectionne(event: any): void {
  const fichier = event.target.files[0];
  if (fichier) {
    this.fichierSelectionne = fichier;
    if (!this.titreDocument) {
      this.titreDocument = fichier.name;
    }
  }
}

uploaderDocument(): void {
  if (!this.fichierSelectionne || !this.titreDocument) return;

  this.uploadEnCours = true;
  const formData = new FormData();
  formData.append('fichier',       this.fichierSelectionne);
  formData.append('type_document', this.typeDocument);
  formData.append('titre',         this.titreDocument);
  formData.append('description',   this.descriptionDocument);

  this.dossierService.uploaderDocument(this.patientId, formData)
    .subscribe({
      next: (doc) => {
        this.documents.unshift(doc);
        this.uploadEnCours = false;
        this.afficherFormulaireDoc = false;
        this.fichierSelectionne = null;
        this.titreDocument = '';
        this.descriptionDocument = '';
        this.typeDocument = 'autre';
        this.snackBar.open(
          'Document uploadé avec succès.',
          'Fermer',
          { duration: 3000 }
        );
      },
      error: (err) => {
        this.uploadEnCours = false;
        this.snackBar.open(
          err.error?.detail || 'Erreur lors de l\'upload.',
          'Fermer',
          { duration: 4000 }
        );
      }
    });
}

supprimerDocument(id: number): void {
  this.dossierService.supprimerDocument(id).subscribe({
    next: () => {
      this.documents = this.documents.filter(d => d.id !== id);
      this.snackBar.open(
        'Document supprimé.',
        'Fermer',
        { duration: 3000 }
      );
    },
    error: () => {}
  });
}

getTailleLabel(taille: number): string {
  if (taille < 1024) return `${taille} o`;
  if (taille < 1024 * 1024) return `${(taille/1024).toFixed(1)} Ko`;
  return `${(taille/(1024*1024)).toFixed(1)} Mo`;
}

getTypeLabel(type: string): string {
  const t = this.typesDocument.find(x => x.value === type);
  return t ? t.label : type;
}

getIconeType(type: string): string {
  switch (type) {
    case 'ordonnance':   return 'medication';
    case 'compte_rendu': return 'description';
    case 'analyse':      return 'science';
    case 'imagerie':     return 'radiology';
    case 'certificat':   return 'verified';
    default:             return 'attach_file';
  }
}
  consultations: any[] = [];

  colonnesConsultations = [
    'date', 'medecin', 'motif', 'statut', 'actions'
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dossierService: DossierService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.patientId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.formulaireConsultation = this.fb.group({
      date_consultation: [
        new Date().toISOString().substring(0, 16),
        Validators.required
      ],
      motif:           ['', Validators.required],
      notes_cliniques: [''],
      diagnostic:      [''],
      statut:          ['stable', Validators.required],
    });

    this.chargerPatient();
    this.chargerDocuments();
    // Dans ngOnInit, initialise le formulaire prescription :
this.formulairePrescription = this.fb.group({
  medicament:   ['', Validators.required],
  posologie:    ['', Validators.required],
  instructions: [''],
  duree_jours:  [7, [Validators.required, Validators.min(1)]],
});
  }

  // Méthodes :
ajouterPrescription(consultation: any): void {
  this.consultationPourPrescription = consultation;
  this.afficherFormulairePrescription = true;
  this.consultationSelectionnee = consultation;
}

annulerPrescription(): void {
  this.afficherFormulairePrescription = false;
  this.formulairePrescription.reset({ duree_jours: 7 });
  this.consultationPourPrescription = null;
}

soumettrePrescription(): void {
  if (this.formulairePrescription.invalid) return;
  if (!this.consultationPourPrescription) return;

  const data = {
    medicament:   this.formulairePrescription.value.medicament,
    posologie:    this.formulairePrescription.value.posologie,
    instructions: this.formulairePrescription.value.instructions || '',
    duree_jours:  this.formulairePrescription.value.duree_jours,
  };

  this.dossierService.ajouterPrescription(
    this.consultationPourPrescription.id,
    data
  ).subscribe({
    next: (prescription) => {
      console.log('Prescription créée :', prescription);
      this.snackBar.open(
        'Prescription ajoutée avec succès.',
        'Fermer',
        { duration: 3000 }
      );
      this.afficherFormulairePrescription = false;
      this.formulairePrescription.reset({ duree_jours: 7 });

      // Recharger les consultations pour voir la prescription
      const dossierId = (this.patient as any).dossier?.id;
      if (dossierId) this.chargerConsultations(dossierId);

      // Mettre à jour la consultation sélectionnée
      if (this.consultationSelectionnee?.id ===
          this.consultationPourPrescription.id) {
        this.consultationSelectionnee.prescriptions = [
          ...(this.consultationSelectionnee.prescriptions || []),
          prescription
        ];
      }
      this.consultationPourPrescription = null;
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

  chargerPatient(): void {
    this.chargement = true;

    this.dossierService.getPatient(this.patientId).subscribe({
      next: (data) => {
        console.log('Patient chargé :', data);

        this.patient = {
          ...data,
          anamnese: data.anamnese || {
            diabete:                        false,
            hypertension:                   false,
            asthme:                         false,
            maladies_cardiaques:            false,
            tuberculose:                    false,
            vih_sida:                       false,
            drepanocytose:                  false,
            epilepsie:                      false,
            cancer:                         false,
            insuffisance_renale:            false,
            autre_maladie:                  '',
            diabete_familial:               false,
            cancer_familial:                false,
            hypertension_familiale:         false,
            maladies_cardiaques_familiales: false,
            allergies:                      data.allergies || '',
            fumeur:                         false,
            alcool:                         false,
            activite_physique:              'moderee' as const,
            profession:                     '',
            notes_complementaires:          ''
          }
        };

        this.chargement = false;

        if (data.dossier?.id) {
          this.chargerConsultations(data.dossier.id);
        }
      },
      error: (err) => {
        console.error('Erreur chargement patient :', err);
        this.chargement = false;
      }
    });
  }

  chargerConsultations(dossierId: number): void {
    this.dossierService.getConsultations(dossierId).subscribe({
      next: (data) => {
        console.log('Consultations chargées :', data);
        this.consultations = data;
      },
      error: (err) => {
        console.error('Erreur consultations :', err);
        this.consultations = [];
      }
    });
  }

  nouvelleConsultation(): void {
    this.afficherFormulaireConsultation = true;
    this.consultationSelectionnee = null;
  }

  annulerConsultation(): void {
    this.afficherFormulaireConsultation = false;
    this.formulaireConsultation.reset({
      date_consultation: new Date().toISOString().substring(0, 16),
      statut: 'stable'
    });
  }

  soumettreConsultation(): void {
    if (this.formulaireConsultation.invalid) return;

    const dossierId = (this.patient as any).dossier?.id;

    if (!dossierId) {
      this.snackBar.open(
        'Aucun dossier médical trouvé pour ce patient.',
        'Fermer',
        { duration: 4000 }
      );
      return;
    }

    const donneesConsultation = {
      dossier:           dossierId,
      date_consultation: this.formulaireConsultation
                            .value.date_consultation,
      motif:             this.formulaireConsultation.value.motif,
      notes_cliniques:   this.formulaireConsultation
                            .value.notes_cliniques || '',
      diagnostic:        this.formulaireConsultation
                            .value.diagnostic || '',
      statut:            this.formulaireConsultation.value.statut,
    };

    console.log('Données envoyées :', donneesConsultation);

    this.dossierService.creerConsultation(donneesConsultation)
      .subscribe({
        next: (data) => {
          console.log('Consultation créée :', data);
          this.snackBar.open(
            'Consultation enregistrée avec succès',
            'Fermer',
            { duration: 3000 }
          );
          this.afficherFormulaireConsultation = false;
          this.formulaireConsultation.reset({
            date_consultation: new Date().toISOString().substring(0, 16),
            statut: 'stable'
          });
          this.chargerConsultations(dossierId);
        },
        error: (err) => {
          console.error('Erreur :', err.status, err.error);
          this.snackBar.open(
            `Erreur ${err.status} : ${JSON.stringify(err.error)}`,
            'Fermer',
            { duration: 5000 }
          );
        }
      });
  }

  voirDetailConsultation(consultation: any): void {
    this.consultationSelectionnee = consultation;
    this.afficherFormulaireConsultation = false;
  }

  fermerDetail(): void {
    this.consultationSelectionnee = null;
  }

  getInitiales(): string {
    if (!this.patient.prenom || !this.patient.nom) return '?';
    return `${this.patient.prenom.charAt(0)}${this.patient.nom.charAt(0)}`
      .toUpperCase();
  }

  getMaladiesActives(): string[] {
    if (!this.patient.anamnese) return [];
    const a = this.patient.anamnese;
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

  getAllergies(): string[] {
    const allergies = this.patient.anamnese?.allergies
                   || (this.patient as any).allergies
                   || '';
    if (!allergies) return [];
    return allergies.split(',')
      .map((a: string) => a.trim())
      .filter((a: string) => a.length > 0);
  }

  getActiviteLabel(): string {
    switch (this.patient.anamnese?.activite_physique) {
      case 'aucune':  return 'Aucune';
      case 'moderee': return 'Modérée';
      case 'intense': return 'Intense';
      default:        return '-';
    }
  }

  getStatutLabel(statut: string): string {
    switch (statut) {
      case 'stable':           return 'Stable';
      case 'critique':         return 'Critique';
      case 'soins_palliatifs': return 'Soins palliatifs';
      default:                 return statut;
    }
  }

  retourDashboard(): void {
    this.router.navigate(['/medecin']);
  }
}
