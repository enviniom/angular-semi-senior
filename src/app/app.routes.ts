import { Routes } from '@angular/router';
import { Main } from './layout/main/main';

export const routes: Routes = [
    {
        path: '',
        children: [
            {
                path: 'products',
                loadChildren: () => import('./features/products/products.routes').then(m => m.productsRoutes)
            },
            {
                path: '',
                redirectTo: 'products',
                pathMatch: 'full'
            }
        ]
    },
    {
        path: '**',
        redirectTo: 'products'
    }
];
