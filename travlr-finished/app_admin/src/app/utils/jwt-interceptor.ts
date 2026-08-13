import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { Authentication } from '../services/authentication';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authenticationService = inject(Authentication);
  const token = authenticationService.getToken();

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};