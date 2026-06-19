import { createBookingService ,} from "../services/booking.service";
import {Request,Response,NextFunction} from "express"

export async function createBookingControl(req : Request , res : Response , next : NextFunction){

    const booking = await createBookingService(req.body) ;

   try{ res.status(400).json({
        message : "Booking created successfully" ,
        success : true 
    })}catch(err){
        // here i want error handling 
    }
}

