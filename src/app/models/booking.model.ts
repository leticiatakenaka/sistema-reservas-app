export interface Booking {
  id: string;
  propertyTitle: string; 
  guestName: string; 
  checkInDate: string;
  checkOutDate: string;
  totalPrice: number;
  status: number; 
}

export enum BookingStatus {
  Pending = 0,
  Confirmed = 1,
  Cancelled = 2,
  Completed = 3
}