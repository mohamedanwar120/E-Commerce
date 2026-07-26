import { Routes } from "@angular/router";
import { ProductsPageComponent } from "./pages/products-page/products-page.component";
import { ProductsDetailsComponent } from "./pages/products-details/products-details.component";

export const PRODUCTS_ROUTES :Routes =[
    {
        path:'',
        component:ProductsPageComponent
    },
    

]