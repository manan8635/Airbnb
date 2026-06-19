import { createBooking } from "../repositories/Booking.respository";
import type { BookingDto } from "../dto/Booking.dto";

export async function createBookingService(createBookingData : BookingDto){

    // createBookingData pe koi bhi business logic krna h toh yaha krna hoga
    
    const bookings = await createBooking(createBookingData)
    return bookings
}