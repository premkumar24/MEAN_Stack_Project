import { HttpInterceptorFn } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { ApiService } from '../services/api.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const apiService = inject(ApiService);
  const notificationService = inject(NotificationService);

  if (req.url.includes('auth/login') || req.url.includes('auth/register') || req.url.endsWith('product/')) {
    return next(req);
  } else {
    const token: any = localStorage.getItem('authToken');
    if (token) {
      var currentTime = Date.now();
      var decoded: any = jwtDecode(token);
      var expiryTime: any = decoded.exp * 1000;

      if (currentTime > expiryTime) {
        apiService.removeAuthToken();
        notificationService.showNotification("Token expired", "error")
        router.navigate(['/login']);
        return throwError(() => new Error("Token expired"));
      }
      req = req.clone({ setHeaders: { "Authorization": `Bearer ${token}` } })
    }
  }


  return next(req);
};
