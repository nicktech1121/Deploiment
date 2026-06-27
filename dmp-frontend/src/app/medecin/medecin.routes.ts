// import { Routes } from '@angular/router';

// export const medecinRoutes: Routes = [
//   {
//     path: '',
//     loadComponent: () =>
//       import('./dashboard/dashboard')
//         .then(m => m.Dashboard)
//   },
//   {
//     path: 'patients',
//     loadComponent: () =>
//       import('./liste-patients/liste-patients')
//         .then(m => m.ListePatients)
//   },
//   {
//     path: 'nouveau-patient',
//     loadComponent: () =>
//       import('./anamnese-form/anamnese-form')
//         .then(m => m.AnamneseForm)
//   },
//   {
//     path: 'dossier/:id',
//     loadComponent: () =>
//       import('./dossier-patient/dossier-patient')
//         .then(m => m.DossierPatient)
//   }
// ];

import { Routes } from '@angular/router';

export const medecinRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./dashboard/dashboard')
        .then(m => m.Dashboard)
  },
  {
    path: 'patients',
    loadComponent: () =>
      import('./liste-patients/liste-patients')
        .then(m => m.ListePatients)
  },
  {
    path: 'nouveau-patient',
    loadComponent: () =>
      import('./anamnese-form/anamnese-form')
        .then(m => m.AnamneseForm)
  },
  {
    path: 'dossier/:id',
    loadComponent: () =>
      import('./dossier-patient/dossier-patient')
        .then(m => m.DossierPatient)
  },
  {
    path: 'partages',
    loadComponent: () =>
      import('./partages/partages')
        .then(m => m.Partages)
  },
  {
    path: 'partages/recus',
    loadComponent: () =>
      import('./partages-recus/partages-recus')
        .then(m => m.PartagesRecus)
  }
];
