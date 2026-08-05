import { Routes } from "@angular/router";
import { PaymentPageComponent } from "./pages/payment-page/payment-page.component";

export const PAYMENT_ROUTES: Routes =[

    {
        path:'',
        loadComponent:()=> import('./pages/payment-page/payment-page.component').then((m) =>m.PaymentPageComponent),
    }
]