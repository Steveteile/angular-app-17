import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent {
  isAdding = false;
  newItem = '';
  items: string[] = ['Item 1', 'Item 2', 'Item 3'];

  
  showAddForm() {
    this.isAdding = true;
}
addItem() {
  if (this.newItem.trim()) {
    this.items.push(this.newItem);
    this.newItem = '';
    this.isAdding = false;
  }
}

cancelAdd() {
  this.isAdding = false;
}
}