import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { Facade } from '../../../application/facade';
import { PRODUCTS_PROVIDERS } from '../../../providers';
import { Router, RouterLink } from "@angular/router";
import { ProductTable } from '../../components/product-table/product-table';
import { Product } from '../../../domain/model';
import { DeleteModal } from '../../components/delete-modal/delete-modal';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterLink, ProductTable, ReactiveFormsModule, DeleteModal],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  providers: [PRODUCTS_PROVIDERS],
})
export class ProductList implements OnInit {
  pageSize = signal(5);
  searchControl = new FormControl('');
  showDeleteModal = signal(false);
  productToDelete = signal<Product | null>(null);
  
  constructor(public facade: Facade, private router: Router) {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed()
      )
      .subscribe(value => {
        this.facade.filterProducts(value || '');
      });
  }

  ngOnInit() {
    this.facade.loadProducts();
  }
  
  handleEdit(product: Product) {
    this.router.navigate(['/products/edit', product.id]);
  }
  
  handleDelete(product: Product) {
    this.productToDelete.set(product);
    this.showDeleteModal.set(true);
  }
  
  closeDeleteModal() {
    this.showDeleteModal.set(false);
    this.productToDelete.set(null);
  }
  
  async confirmDelete() {
    const product = this.productToDelete();
    if (product) {
      await this.facade.deleteProduct(product.id);
      this.closeDeleteModal();
    }
  }
  
  changePageSize(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.pageSize.set(parseInt(select.value, 10));
  }
}
