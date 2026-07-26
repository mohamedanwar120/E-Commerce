import { environment } from './../../../../environments/environment.development';
import { inject, Injectable } from "@angular/core";
import { BaseHttp } from "../../../core/services/utilities/base-http.service";
import { APP_APIS } from "../../../core/constants/App-apis";
import { HttpParams } from "@angular/common/http";
import { Router } from '@angular/router';
import { CartService } from '../../cart/services/cart.service';

export interface Session{
    url:string;
    Success_url:string;
    cancel_url:string;
}

export interface IOnlinePayemntResponse{
    status:string;
    session:Session;
}

@Injectable({
    providedIn: 'root'
})
export class paymentService extends BaseHttp {

    private readonly router = inject(Router);
    private readonly cartService = inject(CartService);

    cashPayemnt(userDetails: {}, cartId: string) {
        this.http.post(`${APP_APIS.PAYMENT.cash}/${cartId}`, {
            shippingAddress: userDetails
        })
            .subscribe({
                next: (response) => {
                    this.router.navigateByUrl('/allorders');
                    this.cartService.numOfCartItems.next(0)
                }
            })
    }

    onlinePayemnt(userDetails: {}, cartId: string) {
        const param = new HttpParams().append('url', environment.appUrl)

        this.http.post<IOnlinePayemntResponse>
        (`${APP_APIS.PAYMENT.online}/${cartId}`, {
            shippingAddress: userDetails
        }, {
            params: param
        }
        ).subscribe({
            next: (response) => {
                window.location.assign(response.session.url)

            }
        })
    }
}