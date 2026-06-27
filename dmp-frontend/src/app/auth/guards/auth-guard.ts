// import { CanActivateFn } from '@angular/router';

// export const authGuard: CanActivateFn = (route, state) => {
//   return true;
// };

import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.estConnecte()) {
    router.navigate(['/login']);
    return false;
  }

  const rolesAutorises = route.data['roles'] as string[];
  if (rolesAutorises?.length > 0) {
    const role = authService.getRole();
    if (!role || !rolesAutorises.includes(role)) {
      router.navigate(['/login']);
      return false;
    }
  }

  return true;
};
// import { inject } from '@angular/core';
// import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
// import { AuthService } from '../services/auth.service';

// export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {

//   // ═══ MODE TEST — retire ce return true quand le backend est prêt ═══
//   return true;

//   const authService = inject(AuthService);
//   const router      = inject(Router);

//   if (!authService.estConnecte()) {
//     router.navigate(['/login']);
//     return false;
//   }

//   const rolesAutorises = route.data['roles'] as string[];
//   if (rolesAutorises?.length > 0) {
//     const role = authService.getRole();
//     // Cast explicite en string après vérification null
//     if (!role || !rolesAutorises.includes(role as string)) {
//       router.navigate(['/login']);
//       return false;
//     }
//   }

//   return true;
// };
