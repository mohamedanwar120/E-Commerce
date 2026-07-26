import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/layout/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { AUTH_ROUTES } from './features/auth/auth.routes';
import { HOME_ROUTES } from './features/home/home.routes';
import { PRODUCTS_ROUTES } from './features/products/products.routes';
import { Categories_ROUTES } from './features/categories/categories.routes';
import { BRANDS_ROUTES } from './features/brands/brands.routes';
import { ProductsDetailsComponent } from './features/products/pages/products-details/products-details.component';
import { authGuard } from './core/guard/auth-guard';
import { loggedGuard } from './core/guard/logged-guard';
import { CART_ROUTES } from './features/cart/cart.routes';
import { PAYMENT_ROUTES } from './features/payment/payment.routes';
import { OREDRS_ROUTES } from './features/orders/orders.routes';

export const routes: Routes = [


    //auth 

    {
        path: '',
        component: AuthLayoutComponent,
        canActivate:[loggedGuard],
        children: AUTH_ROUTES
    },

    // user
    {
        path: '',
        canActivate:[authGuard],
        component: MainLayoutComponent,
        children: [
            {
                path: 'home',
                children: HOME_ROUTES
            },
            {
                path: 'products',
                children: PRODUCTS_ROUTES
            },
            {
                path: 'details/:id/:slug',
                component: ProductsDetailsComponent
            },
            {
                path: 'details/:id',
                component: ProductsDetailsComponent
            },
            {
                path: 'Categories',
                children: Categories_ROUTES
            },
            {
                path: 'brands',
                children: BRANDS_ROUTES
            },
            {
                path: 'Cart',
                children: CART_ROUTES
            },
            {
                path: 'payment/:cartId',
                children: PAYMENT_ROUTES
            },
            {
                path: 'allorders',
                children: OREDRS_ROUTES
            },
            
        ]
    },


    // not-found
    {
        path: 'not-found',
        loadComponent: () => import('./features/static-pages/not-found/not-found.component').then(m => m.NotFoundComponent)
    },
    {
        path: '**',
        redirectTo: 'not-found'
    }
];
