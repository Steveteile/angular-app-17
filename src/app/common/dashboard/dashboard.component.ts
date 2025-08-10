import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { ChartData, ChartOptions } from 'chart.js';
import { filter } from 'rxjs';
import { NgChartsModule } from 'ng2-charts';
import { NgIf } from '@angular/common';
import { MedicineService } from '../../Services/medicine.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgChartsModule,NgIf],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  medicines: any[] = [];
    showChart = false;
  
  // Chart Configs
    public barChartType: 'bar' = 'bar';
    public barChartData: ChartData<'bar'> = {
    labels: [],  // Required: even if labels are empty initially
    datasets: [
        { data: [], label: 'Stock Quantity', backgroundColor: '#39A6A3' }
      ]
    };


    public barChartOptions: ChartOptions<'bar'> = {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Medicine'
          },
          ticks: {
            callback: (val, index) => this.medicines[index]?.medicineName || ''
          }
        },
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Stock Quantity'
          }
        }
      }
    };
    
    constructor(private medService: MedicineService) {}
    
    ngOnInit() {      
      console.log('DashboardComponent initialized');
      this.getMedicineList();
    }
    
    getMedicineList() {
      debugger;
        this.medService.GetMedicinList().subscribe({
          next: (response: any[]) => {
            this.medicines = response;
              console.log("Dashboard list is :", response);
            // Chart Data
            this.barChartData = {
              labels: this.medicines.map(m => m.medicineName),
              datasets: [
                {
                  data: this.medicines.map(m => m.quantity),
                  label: 'Stock Quantity',
                  backgroundColor: '#39A6A3'
                }
              ]
            };
            this.showChart = true;
          },
          error: (err) => {
            console.error('Error fetching medicine list', err);
          }
        });
      }
  } 
