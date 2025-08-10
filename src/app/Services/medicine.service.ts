import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment/environment';
import { MedicineReq } from '../Medicine/medicine.model';
import { Observable, tap } from 'rxjs';
import { response } from 'express';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {
  private baseUrl = environment.medicineApiUrl;
  constructor(private http:HttpClient) { }

  AddMedicine(data:MedicineReq):Observable<any>{
    return this.http.post(`${this.baseUrl}/addMedicine`,data).pipe(
      tap((response)=>{

      })
    );
  }
  
  GetMedicinList():Observable<any>{
    debugger;
    return this.http.get(`${this.baseUrl}/GetMedicineList`).pipe(
      tap((response)=>{
        console.log("Medicine list is: ",response);
      })
    );
  }
}
