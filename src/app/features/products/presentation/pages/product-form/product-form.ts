import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Component, inject, Input, input } from '@angular/core';
import { PRODUCTS_PROVIDERS } from '../../../providers';
import { Facade } from '../../../application/facade';
import { Product } from '../../../domain/model';
import { dateToDDMMYYYY } from '../../../../../shared/utils/date';

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
  providers: [PRODUCTS_PROVIDERS],
})
export class ProductForm {
  @Input() product: Product | null = null;
  @Input() isEditMode: boolean = false;

  private fb = inject(FormBuilder);
  public facade = inject(Facade);

  form = this.fb.group({
    id: [''],
    name: [null],
    description: [''],
    logo: [''],
    date_release: [dateToDDMMYYYY()],
    date_revision: [''],
  });

  onSubmit() {
    console.log('Form submitted with value:', this.form.value);
    // if (this.form.invalid) {
    //   console.warn('Form is invalid:', this.form.errors);
    //   this.form.markAllAsTouched();
    //   return;
    // }
    const product = this.getProductFromForm();
    console.log('Submitting product:', product);
    this.facade.addProduct(product);
  }

  getProductFromForm(): Product {
    const formValue = this.form.value;
    return {
      id: formValue.id || '',
      name: formValue.name || '',
      description: formValue.description || '',
      logo: formValue.logo || '',
      date_release: new Date(),
      date_revision: new Date(),
    };
  }
}
