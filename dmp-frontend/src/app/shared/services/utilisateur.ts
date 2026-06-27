// // import { Injectable } from '@angular/core';

// // @Injectable({
// //   providedIn: 'root',
// // })
// // export class Utilisateur {}

// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { environment } from '../../environments/environment';

// @Injectable({ providedIn: 'root' })
// export class UtilisateurService {

//   private apiUrl = environment.apiUrl;

//   constructor(private http: HttpClient) {}

//   getUtilisateurs(): Observable<any[]> {
//     return this.http.get<any[]>(`${this.apiUrl}/auth/utilisateurs/`);
//   }
//   getMonDossier(): Observable<any> {
//   return this.http.get<any>(`${this.apiUrl}/patients/mon-dossier/`);
// }
//   getAuditLogs(filtres?: any): Observable<any[]> {
//     let url = `${this.apiUrl}/audit/logs/`;
//     if (filtres?.action) {
//       url += `?action=${filtres.action}`;
//     }
//     return this.http.get<any[]>(url);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UtilisateurService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getUtilisateurs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/auth/utilisateurs/`);
  }

  getAuditLogs(filtres?: any): Observable<any[]> {
    let url = `${this.apiUrl}/audit/logs/`;
    if (filtres?.action) {
      url += `?action=${filtres.action}`;
    }
    return this.http.get<any[]>(url);
  }

  // Dossier du patient connecté
  getMonDossier(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/patients/mon-dossier/`);
  }

  getMesAcces(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/audit/mes-acces/`);
}
  // Consultations d'un dossier
  getConsultationsPatient(dossierId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/consultations/?dossier=${dossierId}`
    );
  }
  getDocumentsPatient(patientId: number): Observable<any[]> {
  return this.http.get<any[]>(
    `${this.apiUrl}/patients/${patientId}/documents/`
  );
}
}
