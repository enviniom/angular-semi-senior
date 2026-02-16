import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../domain/model';
import { ProductRow } from '../product-row/product-row';

@Component({
  selector: 'app-product-table',
  imports: [CommonModule, ProductRow],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTable {
  products = input.required<Product[]>();
  onEdit = output<Product>();
  onDelete = output<Product>();
  
  handleEdit(product: Product) {
    this.onEdit.emit(product);
  }
  
  handleDelete(product: Product) {
    this.onDelete.emit(product);
  }
}
