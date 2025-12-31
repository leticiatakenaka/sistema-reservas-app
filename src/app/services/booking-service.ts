import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking } from '../models/booking.model';
import { PagedResponse } from '../models/paged-response.model';

@Injectable({
    providedIn: 'root'
})
export class BookingService {
    private apiUrl = 'https://localhost:7152/api/booking';

    constructor(private http: HttpClient) { }

    getBookings(): Observable<PagedResponse<Booking>> {
        return this.http.get<PagedResponse<Booking>>(this.apiUrl);
    }
}