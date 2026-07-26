import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { STORED_KEYS } from '../constants/StoredKeys';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  //SSR
  const excludedUrls = ['login', 'register'];
  if (excludedUrls.some((url: string) => req.urlWithParams.includes(url))) return next(req);
  // if(!req.urlWithParams.includes('cart') && !req.urlWithParams.includes('orders') )  return next(req);

  const platfromId =inject(PLATFORM_ID) 
  if(isPlatformBrowser(platfromId)){
    const token =localStorage.getItem(STORED_KEYS.USER_TOKEN);

    if(token){
      req =req.clone({
        setHeaders: {
          token: token,
        },
      });
    }
  }
  return next(req);
};
