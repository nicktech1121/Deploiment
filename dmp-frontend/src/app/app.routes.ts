// import { Routes } from '@angular/router';

// export const routes: Routes = [];
import { Routes } from '@angular/router';
import { authGuard } from './auth/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login')
        .then(m => m.Login)
  },
  {
    path: 'totp',
    loadComponent: () =>
      import('./auth/totp/totp')
        .then(m => m.Totp)
  },
  {
    path: 'totp-setup',
    loadComponent: () =>
      import('./auth/totp-setup/totp-setup')
        .then(m => m.TotpSetup)
  },
  {
    path: 'medecin',
    loadChildren: () =>
      import('./medecin/medecin.routes')
        .then(m => m.medecinRoutes),
    canActivate: [authGuard],
    data: { roles: ['MEDECIN', 'INFIRMIER', 'MEDECIN_VISITEUR'] }
  },
  {
    path: 'patient',
    loadChildren: () =>
      import('./patient/portail/patient.routes')
        .then(m => m.patientRoutes),
    canActivate: [authGuard],
    data: { roles: ['PATIENT'] }
  },
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.routes')
        .then(m => m.adminRoutes),
    canActivate: [authGuard],
    data: { roles: ['ADMIN'] }
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
