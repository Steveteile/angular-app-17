import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpResponse,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const startTime = Date.now();
    const token = localStorage.getItem('accessToken'); // or from a service

    console.log('%c[Request Started]', 'color: blue; font-weight: bold;', {
      method: req.method,
      url: req.urlWithParams,
      headers: req.headers.keys(),
      body: req.body
    });

    // Clone request only if token exists
    const modifiedReq = token
      ? req.clone({
          setHeaders: { Authorization: `Bearer ${token}` }
        })
      : req;

    return next.handle(modifiedReq).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          const elapsed = Date.now() - startTime;
          console.log('%c[Response Received]', 'color: green; font-weight: bold;', {
            status: event.status,
            url: modifiedReq.urlWithParams,
            duration: `${elapsed} ms`,
            body: event.body
          });
        }
      }),
      catchError((error: HttpErrorResponse) => {
        const elapsed = Date.now() - startTime;
        console.error('%c[Request Failed]', 'color: red; font-weight: bold;', {
          status: error.status,
          url: modifiedReq.urlWithParams,
          duration: `${elapsed} ms`,
          message: error.message,
          error: error.error
        });
        return throwError(() => error);
      })
    );
  }
}