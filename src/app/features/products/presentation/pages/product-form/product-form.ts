import { CommonModule } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Component, inject } from '@angular/core';
import { PRODUCTS_PROVIDERS } from '../../../providers';
import { Facade } from '../../../application/facade';
import { Product } from '../../../domain/model';

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
  providers: [PRODUCTS_PROVIDERS],
})
export class ProductForm {
  private fb = inject(NonNullableFormBuilder);
  public facade = inject(Facade);

  form = this.fb.group({
    id: [''],
    name: [''],
    description: [''],
    logo: [''],
    date_release: [new Date()],
    date_revision: [new Date()],
  });

  onSubmit() {
    if (this.form.invalid) {
      console.warn('Form is invalid:', this.form.errors);
      this.form.markAllAsTouched();
      return;
    }

    const product = this.form.value as Product;
    console.log('Submitting product:', product);
    this.facade.addProduct(product);
  }
}
