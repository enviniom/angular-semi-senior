import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../domain/model';
import { ProductRepository } from '../domain/repository';
import { FormError, HttpError } from '../../../core/constants/htttpError.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Facade {

  constructor(private repository: ProductRepository) { }

  private _products = signal<Product[]>([]);
  private _loading = signal<boolean>(false);
  private _error = signal<HttpError | null>(null);
  private _errorMessage = signal<string>('');
  private _searchTerm = signal<string>('');

  readonly products = computed(() => this._products());
  readonly loading = computed(() => this._loading());
  readonly error = computed(() => this._errorMessage());
  readonly idError = computed(() => this.getAllFieldErrors('id') || null);
  readonly nameError = computed(() => this.getAllFieldErrors('name') || null);
  readonly descriptionError = computed(() => this.getAllFieldErrors('description') || null);
  readonly logoError = computed(() => this.getAllFieldErrors('logo') || null);
  readonly dateReleaseError = computed(() => this.getAllFieldErrors('date_release') || null);
  readonly dateRevisionError = computed(() => this.getAllFieldErrors('date_revision') || null);
  readonly totalProducts = computed(() => this._products().length);
  readonly searchTerm = computed(() => this._searchTerm());
  readonly filteredProducts = computed(() => {
    const term = this._searchTerm().toLowerCase();
    return this._products().filter(p => p.name.toLowerCase().includes(term));
  });


  async loadProducts(): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    this._errorMessage.set('');
    try {
      const products = await this.repository.getAll();
      this._products.set(products);
    } catch (error) {
      const err = error as HttpError;
      console.error('Error loading products:', error);
      this._error.set(err || null);
      this._errorMessage.set(err?.message || 'error loading products');
    } finally {
      this._loading.set(false);
    }
  }

  async addProduct(product: Product): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    this._errorMessage.set('');
    try {
      const newProduct = await this.repository.create(product);
      await this.loadProducts();
    } catch (error) {
      const err = error as HttpError;
      console.error('Error adding product:', error);
      this._error.set(err || null);
      this._errorMessage.set('Hay errores en el formulario. Por favor, corrígelos e intenta de nuevo.');
    } finally {
      this._loading.set(false);
    }
  }

  async updateProduct(id: string, product: Product): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    this._errorMessage.set('');
    try {
      const updatedProduct = await this.repository.update(id, product);
      await this.loadProducts();
    } catch (error) {
      const err = error as HttpError;
      console.error('Error updating product:', error);
      this._error.set(err || null);
      this._errorMessage.set('Hay errores en el formulario. Por favor, corrígelos e intenta de nuevo.');
    } finally {
      this._loading.set(false);
    }
  }

  async deleteProduct(id: string): Promise<void> {
    this._loading.set(true);
    this._error.set(null);
    this._errorMessage.set('');
    try {
      await this.repository.delete(id);
      await this.loadProducts();
    } catch (error) {
      const err = error as HttpError;
      console.error('Error deleting product:', error);
      this._error.set(err || null);
      this._errorMessage.set('No pudo eliminar el producto. Por favor, intenta de nuevo.');
    } finally {
      this._loading.set(false);
    }
  }

  filterProducts(term: string): void {
    this._searchTerm.set(term);
  }

  verifyId(id: string): Observable<boolean> {
    try {
      return this.repository.verifyId(id);
    } catch (error) {
      console.error('Error checking ID existence:', error);
      return of(false);
    }
  }

  private getAllFieldErrors(field: string): string[] {
    const constrains = this._error()?.error?.errors?.filter(e => e.property === field);
    const h = constrains?.map(e => Object.values(e.constraints || {}));
    const i = h?.map(values => values.join(', ')) || [];
    return i;
  }

}
