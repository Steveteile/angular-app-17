import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent implements OnInit {
  isAdding = false;
  newItem = '';
  items: string[] = ['Item 1', 'Item 2', 'Item 3'];

  employeeForm!:FormGroup;
  constructor(private fb:FormBuilder){}
  
  ngOnInit() {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      dependents: this.fb.array([]) // dynamic list
    });

    // Initialize with one dependent
    this.addDependent();
  }

  get dependents(): FormArray {
    return this.employeeForm.get('dependents') as FormArray;
  }

  createDependent(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      age: ['', Validators.required]
    });
  }

  addDependent() {
    this.dependents.push(this.createDependent());
  }

  removeDependent(index: number) {
    this.dependents.removeAt(index);
  }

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
submitForm() {
    if (this.employeeForm.valid) {
      console.log(this.employeeForm.value);
    }
  }
}