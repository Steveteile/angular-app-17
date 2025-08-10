import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MedicineReq } from '../medicine.model';
import { MedicineService } from '../../Services/medicine.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-medicin-details',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './medicin-details.component.html',
  styleUrl: './medicin-details.component.css'
})
export class MedicinDetailsComponent implements OnInit {
  medicineForm!: FormGroup;  

  constructor(private fb: FormBuilder, private medService: MedicineService, private router: Router) {}

  ngOnInit(): void {
    this.medicineForm = this.fb.group({
      medicineName: ['', Validators.required],
      category: ['', Validators.required],
      manufacturer: [''],
      batchNumber: [''],
      expiryDate: ['', Validators.required],
      quantity: ['', [Validators.required, Validators.min(1)]],
      price: ['', [Validators.required, Validators.min(0)]],
      notes: ['']
    });

    
  } 

  onSubmit() {
    if (this.medicineForm.valid) {
      const _model: MedicineReq = this.medicineForm.value;
      this.medService.AddMedicine(_model).subscribe({
        next: () => this.router.navigate(['/menu']),
        error: err => alert("Something went wrong: " + JSON.stringify(err.error))
      });
      console.log('Form Submitted', this.medicineForm.value);
    } else {
      this.medicineForm.markAllAsTouched();
    }
  }

  cancel() {
    this.medicineForm.reset();
  }
}