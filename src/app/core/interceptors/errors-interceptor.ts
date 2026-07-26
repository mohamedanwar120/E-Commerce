import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorsInterceptor: HttpInterceptorFn = (req, next) => {
  const tost = inject(ToastrService);
  const platformId = inject(PLATFORM_ID);
  const isBrowser = isPlatformBrowser(platformId);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (isBrowser) {
        if (error.status === 0) {
          tost.error('no internet connection');
        }
        if (error.status === 401) {
          tost.error('unauthorized');
        }
      }

      return throwError(() => error);
    })
  );
};



//old error

// import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
// import { inject } from '@angular/core';
// import { ToastrService } from 'ngx-toastr';
// import { catchError, throwError } from 'rxjs';

// export const errorsInterceptor: HttpInterceptorFn = (req, next) => {
//   const tost = inject(ToastrService)

//   return next(req).pipe(
//     catchError((error:HttpErrorResponse) =>{
//       if(error.status ===0){
//         tost.error('no internet conection')
//       }
//       if(error.status ===401){
//         tost.error('unauthorized')
//       }


//       return throwError(() => error)
//     })
//   );
// };


