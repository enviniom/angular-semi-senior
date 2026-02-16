import { Component, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dropdown',
  imports: [CommonModule],
  templateUrl: './dropdown.html',
  styleUrl: './dropdown.css',
})
export class Dropdown {
  isOpen = signal(false);
  onEdit = output<void>();
  onDelete = output<void>();
  
  toggleDropdown() {
    this.isOpen.update(v => !v);
  }
  
  handleEdit() {
    this.onEdit.emit();
    this.isOpen.set(false);
  }
  
  handleDelete() {
    this.onDelete.emit();
    this.isOpen.set(false);
  }
}
