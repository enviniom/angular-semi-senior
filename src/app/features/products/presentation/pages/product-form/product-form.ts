import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Component, inject, Input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { distinctUntilChanged } from 'rxjs';
import { PRODUCTS_PROVIDERS } from '../../../providers';
import { Facade } from '../../../application/facade';
import { Product } from '../../../domain/model';
import { dateFromDDMMYYYY, dateToDDMMYYYY } from '../../../../../shared/utils/date';
import { getErrorMessage } from '../../../../../shared/utils/formErrors';
import { Router, ActivatedRoute } from '@angular/router';
import { IdExistsValidator } from '../../../application/id-exists.validator';

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
  providers: [PRODUCTS_PROVIDERS],
})
export class ProductForm {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  idValidator = inject(IdExistsValidator);

  @Input() product: Product | null = null;
  @Input() isEditMode: boolean = false;

  private fb = inject(FormBuilder);
  public facade = inject(Facade);
  errorMessage = getErrorMessage;
  private productId: string | null = null;

  form = this.fb.group({
    id: ['', { validators: [Validators.required], asyncValidators: [this.idValidator.validate.bind(this.idValidator)], updateOn: 'blur' }],
    name: ['', { validators: [Validators.required, Validators.minLength(6), Validators.maxLength(100)], updateOn: 'blur' }],
    description: ['', { validators: [Validators.required, Validators.minLength(10), Validators.maxLength(200)], updateOn: 'blur' }],
    logo: ['', { validators: [Validators.required, Validators.pattern(/^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|svg))$/i)], updateOn: 'blur' }],
    date_release: [dateToDDMMYYYY()],
    date_revision: [''],
  });

  constructor() {
    this.form.get('date_revision')?.disable();
    this.updateRevisionDate();
    
    this.form.get('date_release')?.valueChanges
      .pipe(
        distinctUntilChanged(),
        takeUntilDestroyed()
      )
      .subscribe(() => {
        this.updateRevisionDate();
      });

    this.activatedRoute.params
      .pipe(takeUntilDestroyed())
      .subscribe(async (params) => {
        if (params['id']) {
          this.productId = params['id'];
          this.isEditMode = true;
          await this.loadProductForEdit(params['id']);
        }
      });
  }

  private async loadProductForEdit(id: string) {
    if (this.facade.products().length === 0) {
      await this.facade.loadProducts();
    }
    
    const product = this.facade.products().find(p => p.id === id);
    if (product) {
      this.product = product;
      this.fillFormWithProduct(product);
      this.form.get('id')?.disable();
    }
  }

  private fillFormWithProduct(product: Product) {
    this.form.patchValue({
      id: product.id,
      name: product.name,
      description: product.description,
      logo: product.logo,
      date_release: this.convertDateToString(product.date_release),
      date_revision: this.convertDateToString(product.date_revision),
    });
  }

  private convertDateToString(date: Date | string): string {
    if (typeof date === 'string') {
      return date;
    }
    return dateToDDMMYYYY(date);
  }

  async onSubmit() {
    console.log('Form submitted with value:', this.form.getRawValue());
    if (this.form.invalid) {
      console.warn('Form is invalid:', this.form.errors);
      this.form.markAllAsTouched();
      return;
    }
    const product = this.getProductFromForm();
    console.log('Submitting product:', product);
    
    if (this.isEditMode && this.productId) {
      await this.facade.updateProduct(this.productId, product);
    } else {
      await this.facade.addProduct(product);
    }
    
    if (this.facade.error() == '') {
      this.router.navigate(['/products']);
    }
  }

  getProductFromForm(): Product {
    const formValue = this.form.getRawValue();
    const dateRelease = formValue.date_release ? dateFromDDMMYYYY(formValue.date_release) : new Date();
    const dateRevision = formValue.date_revision ? dateFromDDMMYYYY(formValue.date_revision) : new Date(dateRelease.getTime() + 365 * 24 * 60 * 60 * 1000);
    
    const id = this.isEditMode && this.product ? this.product.id : (formValue.id || '');
    
    return {
      id,
      name: formValue.name || '',
      description: formValue.description || '',
      logo: formValue.logo || '',
      date_release: dateRelease,
      date_revision: dateRevision,
    };
  }

  private addOneYear(dateString: string): string {
    const [day, month, year] = dateString.split('/').map(Number);
    const newYear = year + 1;
    return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${newYear}`;
  }

  updateRevisionDate() {
    const dateReleaseControl = this.form.get('date_release');
    const dateRevisionControl = this.form.get('date_revision');
    if (dateReleaseControl?.valid) {
      dateRevisionControl?.setValue(this.addOneYear(dateReleaseControl.value!));
    }
  }

  hasError(fieldName: string): boolean {
    const control = this.form.get(fieldName);
    return !!(control && control.invalid && control.touched);
  }

  resetForm(): void {
    this.form.reset();
    const currentDate = dateToDDMMYYYY();
    this.form.patchValue({
      date_release: currentDate,
    });
    this.updateRevisionDate();
  }
}
