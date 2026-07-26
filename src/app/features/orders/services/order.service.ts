import { inject, Injectable, PLATFORM_ID } from "@angular/core";
import { BaseHttp } from "../../../core/services/utilities/base-http.service";
import { APP_APIS } from "../../../core/constants/App-apis";
import { STORED_KEYS } from "../../../core/constants/StoredKeys";
import { isPlatformBrowser } from "@angular/common";
import { response } from "express";
import { iAllOrdersResponse } from "../interfaces/iAllOrdersResponse";

@Injectable({
    providedIn: 'root',
})

export class OrdersService extends BaseHttp {
    private readonly platfromId = inject(PLATFORM_ID)

    userOrders!:iAllOrdersResponse[]

    getUserOrders() {
        if (isPlatformBrowser(this.platfromId)) {
            const usrtId = localStorage.getItem(STORED_KEYS.USER_ID)

            this.http.get<iAllOrdersResponse[]>(`${APP_APIS.ORDERS.orders}/${usrtId}`).subscribe({
                next:(response) =>{
                    
                    this.userOrders=response.reverse();
                    
                }
            })
        }
    }
}