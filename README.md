Did some basic understanding implementation of How DB works , how migrations and models are made ( Why they are actually made ) 
Then started working on a API for /bookings that shud work to store booking in db But before even going to /Booking , we shud validate it once , to not disturb DB with wrong data
So we do some validation checks using Bookings.middleware.ts , As soon as we did this , we Now move from bottom to up approach
Wrote repository first , got Booking.create there , took instance and returned to service layer
Now service layer can implement some business logic and all ( Just example , BookingAmount calculation = Total days * Per day cost
Then service layer bhi returns Booking and sends to Controller layer , Controller layer is the one which decides ki kya req bhejna h kya response jayega , iske baad koi next function call hoga kya and all
And ha btw ye sb DTO se check bhi honge lge hath , because typescript h na
Then iske baad it Will be sent to routing layer and all , That i have not implemented yet btw , because that is high level things , can be decided later on 
Right now I focused on How to get a Complete CreateBooking thingy 

Now Next commit will be focusing on Idempotency Keys mainly , I will implement how if someone did click on payments page 2 time , then the desired response they shud get ( that is inshort , that click shud be connected to previous click by automatically and shud be voilated that any 2nd click happened and all will be done thru one Only ) ..  
