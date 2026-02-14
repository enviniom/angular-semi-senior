import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductList } from './features/products/presentation/pages/product-list/product-list';
import { ProductForm } from './features/products/presentation/pages/product-form/product-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductList, ProductForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-semi-senior');
}
