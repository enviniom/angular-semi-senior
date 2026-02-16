import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Facade } from '../../../application/facade';
import { PRODUCTS_PROVIDERS } from '../../../providers';
import { RouterLink } from "@angular/router";
import { ProductTable } from '../../components/product-table/product-table';
import { Product } from '../../../domain/model';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterLink, ProductTable],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  providers: [PRODUCTS_PROVIDERS],
})
export class ProductList implements OnInit {
  pageSize = signal(5);
  
  constructor(public facade: Facade) {}

  ngOnInit() {
    this.facade.loadProducts();
  }
  
  handleEdit(product: Product) {
    console.log('Edit product:', product);
  }
  
  handleDelete(product: Product) {
    console.log('Delete product:', product);
  }
  
  changePageSize(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.pageSize.set(parseInt(select.value, 10));
  }
}
