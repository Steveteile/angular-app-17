import { Routes } from '@angular/router';
import { AboutUSComponent } from './common/about-us/about-us.component';
import { ContactComponent } from './common/contact/contact.component';
import { ServicesComponent } from './common/services/services.component';
import { LoginComponent } from './Auth/login/login.component';
import { MenuComponent } from './menu/menu/menu.component';
import { authGuardTsGuard } from './Auth/auth.guard';


export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./Auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'menu',
    canActivate: [authGuardTsGuard],
    loadComponent: () => import('./menu/menu/menu.component').then(m => m.MenuComponent)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];

//export const routes: Routes = [
//   {path:'login',component:LoginComponent},
//   { path: 'about', component: AboutUSComponent },
//   { path: 'services', component: ServicesComponent },
// //   lazyloading route
// { path: 'menu', loadComponent: () => import('./menu/menu/menu.component').then(m => m.MenuComponent) },

//   { path: 'contact', 
//     loadComponent:()=>import('./common/contact/contact.component').then((c)=>c.ContactComponent),
//   },
// {
//   path:'employee',
//   loadComponent:()=>import('./Employee/employee/employee.component').then((c)=>c.EmployeeComponent),
// }
// ];
