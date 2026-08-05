import { Routes } from "@angular/router";
import { CategoriesPageComponent } from "./pages/categories-page/categories-page.component";

export const Categories_ROUTES :Routes = [

    {
        path:'',
        loadComponent:()=> import('./pages/categories-page/categories-page.component').then((m) => m.CategoriesPageComponent)
    }

]