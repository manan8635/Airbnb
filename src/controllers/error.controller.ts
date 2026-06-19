import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors/error";



// step 1 we did was making error.ts , jisme we just made the class that will handle the type of errors
// Which means error me message aayega ya status code aayega Ya kya aayega is tackled by that file


// Step 2 is using that New error class we made , and for this we make a special type of handler always
// hame ek error handler bnana hoga ab
export const AppErrorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {

    res.status(err.status).json({
        message : "Error Occured" 
    })
}

// This err is now taking instance of AppError and it will send According to what is written in your class


// But my question is why we required this error handler when we have to write error things different , for different times
// I am not fully satisfied by this error.controller.ts file  