import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookingsComponent } from './pages/bookings/bookings';
import { LoginComponent } from './pages/login/login';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BookingsComponent, LoginComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('sistema-reservas-app');
}