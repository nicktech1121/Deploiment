// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class Dossier {}

// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { environment } from '../../environments/environment';

// @Injectable({ providedIn: 'root' })
// export class DossierService {

//   private apiUrl = environment.apiUrl;

//   constructor(private http: HttpClient) {}

//   getPatients(): Observable<any[]> {
//     return this.http.get<any[]>(`${this.apiUrl}/patients/`);
//   }

//   getPatient(id: number): Observable<any> {
//     return this.http.get<any>(`${this.apiUrl}/patients/${id}/`);
//   }

//   creerPatient(data: any): Observable<any> {
//     return this.http.post<any>(`${this.apiUrl}/patients/`, data);
//   }

//   getDossier(id: number): Observable<any> {
//     return this.http.get<any>(`${this.apiUrl}/patients/dossiers/${id}/`);
//   }

//   getConsultations(dossierId: number): Observable<any[]> {
//     return this.http.get<any[]>(
//       `${this.apiUrl}/consultations/?dossier=${dossierId}`
//     );
//   }

//   creerConsultation(data: any): Observable<any> {
//     return this.http.post<any>(`${this.apiUrl}/consultations/`, data);
//   }

//   demanderPartage(data: any): Observable<any> {
//     return this.http.post<any>(`${this.apiUrl}/patients/partage/`, data);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DossierService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ─── Patients ────────────────────────────────────────────────
  getPatients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/patients/`);
  }

  getPatient(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/patients/${id}/`);
  }

  creerPatient(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/patients/`, data);
  }

  // ─── Dossiers ────────────────────────────────────────────────
  getDossier(id: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/patients/dossiers/${id}/`
    );
  }

  // ─── Consultations ───────────────────────────────────────────
  getConsultations(dossierId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/consultations/?dossier=${dossierId}`
    );
  }

  getConsultationsDuJour(): Observable<any[]> {
    const aujourd_hui = new Date().toISOString().split('T')[0];
    return this.http.get<any[]>(
      `${this.apiUrl}/consultations/?date=${aujourd_hui}`
    );
  }

  creerConsultation(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/consultations/`, data);
  }

  ajouterPrescription(consultationId: number, data: any): Observable<any> {
  return this.http.post<any>(
    `${this.apiUrl}/consultations/${consultationId}/prescriptions/`,
    data
  );
}

  // ─── Partage ─────────────────────────────────────────────────
  getDemandesEnAttente(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/patients/partage/?statut=EN_ATTENTE`
    );
  }

  // Rechercher un patient par numéro
rechercherPatient(numero: string): Observable<any> {
  return this.http.get<any>(
    `${this.apiUrl}/patients/rechercher/?numero=${numero}`
  );
}

// Mes demandes envoyées
getMesDemandesPartage(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/patients/partage/`);
}

// Demandes reçues
getDemandesRecues(): Observable<any[]> {
  return this.http.get<any[]>(
    `${this.apiUrl}/patients/partage/recus/`
  );
}

// Faire une demande
creerDemandePartage(data: any): Observable<any> {
  return this.http.post<any>(
    `${this.apiUrl}/patients/partage/`,
    data
  );
}

// Répondre à une demande
repondrePartage(id: number, statut: string): Observable<any> {
  return this.http.patch<any>(
    `${this.apiUrl}/patients/partage/${id}/repondre/`,
    { statut }
  );
}

  demanderPartage(data: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/patients/partage/`, data
    );
  }
  getDocuments(patientId: number): Observable<any[]> {
  return this.http.get<any[]>(
    `${this.apiUrl}/patients/${patientId}/documents/`
  );
}

uploaderDocument(patientId: number, formData: FormData): Observable<any> {
  return this.http.post<any>(
    `${this.apiUrl}/patients/${patientId}/documents/`,
    formData
  );
}

supprimerDocument(documentId: number): Observable<any> {
  return this.http.delete<any>(
    `${this.apiUrl}/patients/documents/${documentId}/`
  );
}
}
