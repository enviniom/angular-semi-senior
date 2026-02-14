import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../domain/model';
import { ProductRepository } from '../domain/repository';

@Injectable({
  providedIn: 'root',
})
export class Facade {

  constructor(private repository: ProductRepository) { }

  private _products = signal<Product[]>([]);
  private _loading = signal<boolean>(false);
  private _error = signal<string | null>(null);

  readonly products = computed(() => this._products());
  readonly loading = computed(() => this._loading());
  readonly error = computed(() => this._error());

  readonly totalProducts = computed(() => this._products().length);

  async loadProducts(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const products = await this.repository.getAll();
      this._products.set(products);
    } catch (error) {
      this._error.set('error loading products');
    } finally {
      this._loading.set(false);
    }
  }

  async addProduct(product: Product): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    try {
      const newProduct = await this.repository.create(product);
      await this.loadProducts();
    } catch (error) {
      console.error('Error adding product:', error);
      this._error.set('error adding product');
    } finally {
      this._loading.set(false);
    }
  }

}
