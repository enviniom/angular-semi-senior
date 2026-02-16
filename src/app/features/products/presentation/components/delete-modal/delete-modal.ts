import { Component, input, output } from '@angular/core';
import { Modal } from '../../../../../shared/components/modal/modal';
import { Product } from '../../../domain/model';

@Component({
  selector: 'app-delete-modal',
  imports: [Modal],
  templateUrl: './delete-modal.html',
  styleUrl: './delete-modal.css',
})
export class DeleteModal {
  isOpen = input.required<boolean>();
  product = input<Product | null>(null);
  onCancel = output<void>();
  onConfirm = output<void>();
  
  cancel() {
    this.onCancel.emit();
  }
  
  confirm() {
    this.onConfirm.emit();
  }
}
