import { Routes } from "@angular/router";
import { ProductsPageComponent } from "./pages/products-page/products-page.component";

export const PRODUCTS_ROUTES :Routes =[
    {
        path:'',
        loadComponent:()=> import('./pages/products-page/products-page.component').then((m) =>m.ProductsPageComponent)
    },
    

]