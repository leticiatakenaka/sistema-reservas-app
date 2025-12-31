import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necessário para pipes (date, currency)
import { Booking, BookingStatus } from '../../models/booking.model';
import { BookingService } from '../../services/booking-service';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bookings.html',
  styleUrls: ['./bookings.scss']
})
export class BookingsComponent implements OnInit {
  bookings: Booking[] = [];
  isLoading = true;

  BookingStatus = BookingStatus;

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.carregarReservas();
  }

carregarReservas() {
    this.bookingService.getBookings().subscribe({
      next: (resposta) => {
        this.bookings = resposta.data; 
        
        this.isLoading = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar reservas', erro);
        this.isLoading = false;
      }
    });
  }

  getStatusLabel(status: number): string {
    switch (status) {
      case BookingStatus.Pending: return 'Pendente';
      case BookingStatus.Confirmed: return 'Confirmada';
      case BookingStatus.Cancelled: return 'Cancelada';
      case BookingStatus.Completed: return 'Concluída';
      default: return 'Desconhecido';
    }
  }

  getStatusClass(status: number): string {
      switch (status) {
        case BookingStatus.Pending: return 'pendente';     
        case BookingStatus.Confirmed: return 'confirmada'; 
        case BookingStatus.Cancelled: return 'cancelada';  
        case BookingStatus.Completed: return 'concluida';  
        default: return '';
      }
    }
}