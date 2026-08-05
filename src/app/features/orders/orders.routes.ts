import { Routes } from "@angular/router";
import { OrdersPageComponent } from "./pages/orders-page/orders-page.component";

export const OREDRS_ROUTES: Routes =[

    {
        path:'',
        loadComponent:()=> import('./pages/orders-page/orders-page.component').then((m)=>m.OrdersPageComponent),
    }
]