import { Routes } from '@angular/router';
import { AboutUSComponent } from './common/about-us/about-us.component';
import { ContactComponent } from './common/contact/contact.component';
import { ServicesComponent } from './common/services/services.component';

export const routes: Routes = [
  { path: 'about', component: AboutUSComponent },
  { path: 'services', component: ServicesComponent },
  
//   lazyloading route
  { path: 'contact', 
    loadComponent:()=>import('./common/contact/contact.component').then((c)=>c.ContactComponent),
  },
{
  path:'employee',
  loadComponent:()=>import('./Employee/employee/employee.component').then((c)=>c.EmployeeComponent),
}
];
