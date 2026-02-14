import { Routes } from "@angular/router";

export const productsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./presentation/pages/product-list/product-list').then(m => m.ProductList)
  },
  {
    path: 'add',
    loadComponent: () => import('./presentation/pages/product-form/product-form').then(m => m.ProductForm)
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./presentation/pages/product-form/product-form').then(m => m.ProductForm)
  }
];