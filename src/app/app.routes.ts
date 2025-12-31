import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { BookingsComponent } from './pages/bookings/bookings';
import { HomeComponent } from './pages/home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, 

  { path: 'login', component: LoginComponent },

  { path: 'bookings', component: BookingsComponent },

  { path: 'home', component: HomeComponent } 
];