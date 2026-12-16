import { Router } from "express";
import {
  bookEvent,
  getAllBookingEvents,
  getMyBooking,
  confirmBooking,
  cancelBooking,
} from "../controllers/bookingController.js";
import { authUser, admin } from "../middleware/authMiddleware.js";

// Create booking router
const bookingRoutes = Router();

//  CREATE BOOKING

// User must be logged in to book an event
bookingRoutes.post("/", authUser, bookEvent);

//  GET ALL BOOKINGS

// Only logged-in admin can view all bookings
bookingRoutes.get("/", authUser, admin, getAllBookingEvents);

// GET MY BOOKINGS

// Logged-in user can view their own bookings
bookingRoutes.get("/my", authUser, getMyBooking);

// CONFIRM BOOKING

// Only admin can confirm a booking using booking ID
bookingRoutes.put("/:id/confirm", authUser, admin, confirmBooking);

// CANCEL BOOKING

// Logged-in user can cancel a booking using booking ID
bookingRoutes.delete("/:id", authUser, cancelBooking);

// Export booking router
export default bookingRoutes;
