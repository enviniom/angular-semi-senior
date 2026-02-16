import { Component, input, output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Product } from '../../../domain/model';
import { Dropdown } from '../../../../../shared/components/dropdown/dropdown';

@Component({
  selector: '[app-product-row]',
  imports: [CommonModule, DatePipe, Dropdown],
  templateUrl: './product-row.html',
  styleUrl: './product-row.css',
})
export class ProductRow {
  product = input.required<Product>();
  onEdit = output<Product>();
  onDelete = output<Product>();
  
  handleEdit() {
    this.onEdit.emit(this.product());
  }
  
  handleDelete() {
    this.onDelete.emit(this.product());
  }
}
