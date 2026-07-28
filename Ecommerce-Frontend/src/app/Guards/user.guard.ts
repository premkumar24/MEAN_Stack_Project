import { CanActivateFn } from '@angular/router';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export const userGuard: CanActivateFn = async (route, state) => {
  const apiService = inject(ApiService);
  const router = inject(Router);
  var role = await firstValueFrom(apiService.role$);
  if (!role) {
    router.navigate(['/login'])
     return false; 
    }
  return true;
};
