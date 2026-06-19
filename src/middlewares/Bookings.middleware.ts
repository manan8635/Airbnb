import { Request, Response , NextFunction } from 'express';
import {z} from 'zod'
const Booking = z.object({
    user_id : z.positive(),

    hotel_id : z.positive(),

    check_in_date  : z.date().refine(
        (inputRcvd) => inputRcvd <= new Date() , {
            message : "Past Dates not allowed"
        }
                                    ).refine(
        (inputRcvd) => {
            const max = new Date();
            max.setFullYear(max.getFullYear() + 1);

            return inputRcvd <= max 
                       } , {
            message: "Too far in future",
                           }
    ) ,

    check_out_date : z.date() ,

    total_guests : z.int().min(1).max(10) ,

    booking_amount : z.number().refine((val) => {
        return (Number(val.toFixed(2)) === val ) &&  val>0 ;
        }, {
         message: "Wrong Format of Booking amount , Pls try again ",
        })

}).refine(
  (data) => data.check_out_date > data.check_in_date,
  {
    message: "Check-out date must be after check-in date",
    path: ["check_out_date"], // shows error on checkout field
  }
)

const validateBooking = (req : Request , res : Response , next : NextFunction) => {
  const result = Booking.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: z.treeifyError(result.error),
    }) ;
  }

  req.body = result.data;
  next();
};
