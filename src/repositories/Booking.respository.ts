import { array } from "zod";
import Bookings from "../db/models/Bookings";
import type { BookingDto } from "../dto/Booking.dto";


export async function createBooking( createBookingData : BookingDto ){
    const booking = await Bookings.create(createBookingData) 

    return booking
}

