import Booking from "../models/bookingModel.js";
import Event from "../models/eventModel.js";

// CREATE EVENT BOOKING
const bookEvent = async (req, res) => {
  try {
    // Get event ID and number of seats from request body
    const { eventId, seats } = req.body;

    // Check required fields
    if (!eventId || !seats) {
      return res.status(400).json({
        success: false,
        message: "Event ID and seats are required.",
      });
    }

    // Validate seats
    if (!Number.isInteger(seats) || seats <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid number of seats.",
      });
    }

    // Find event by ID
    const event = await Event.findById(eventId);

    // Check if event exists
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    // Check if user has already booked this event
    const existingBooking = await Booking.findOne({
      userId: req.user._id,
      eventId: eventId,
      status: { $ne: "cancelled" },
    });

    // Prevent duplicate booking
    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "You have already booked this event.",
      });
    }

    // Check available seats
    if (event.availableSeats < seats) {
      return res.status(400).json({
        success: false,
        message: "Not enough seats available.",
      });
    }

    // Calculate total booking amount
    const totalAmount = event.ticketPrice * seats;

    // Create new booking
    const booking = await Booking.create({
      userId: req.user._id,
      eventId: eventId,
      seats,
      totalAmount,
      paymentStatus: "non_paid",
    });

    // Decrease available seats
    event.availableSeats -= seats;

    // Save updated event
    await event.save();

    return res.status(201).json({
      success: true,
      message: "Event booked successfully.",
      booking,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//  GET ALL BOOKINGS (ADMIN)

const getAllBookingEvents = async (req, res) => {
  try {
    // Fetch all bookings with user and event details
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("event");

    return res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 3. GET MY BOOKINGS

const getMyBooking = async (req, res) => {
  try {
    // Find bookings of the logged-in user
    const bookings = await Booking.find({
      user: req.user._id,
    }).populate("event");

    return res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 4. CONFIRM BOOKING (ADMIN)

const confirmBooking = async (req, res) => {
  try {
    // Get booking ID from URL parameters
    const { id } = req.params;
    const paymentStatus = req.body.paymentStatus;

    // Validate payment status
    if (!["paid", "non_paid"].includes(paymentStatus)) {
      return res.status(400).json({ error: "Invalid payment status" });
    }

    // Find booking by ID and populate event details
    const booking = await Booking.findById(id).populate("eventId");

    // Check if booking exists
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    };

    // Prevent confirming an already confirmed booking
    if (booking.status === "confirmed") {
      return res.status(400).json({ error: "Booking is already confirmed" });
    };

    // Fetch the associated event
    const eventId = booking.eventId?._id || booking.eventId;
    const event = await Event.findById(eventId);

    // Check if event exists
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    // Validate the number of seats requested in the booking
    const seatsToBook = Number(booking.seats);
    if (!Number.isFinite(seatsToBook) || seatsToBook <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid seat count in booking.",
      });
    }

    // Get remaining available seats for the event
    const remainingSeats = Number(event.availableSeats ?? 0);

    // Check if enough seats are available before confirming
    if (remainingSeats <= 0 || remainingSeats < seatsToBook) {
      return res.status(400).json({
        success: false,
        canConfirm: false,
        requestedSeats: seatsToBook,
        availableSeats: remainingSeats,
        message: `Booking cannot be confirmed. User requested ${seatsToBook} seat(s), but only ${remainingSeats} seat(s) available.`,
      });
    }

    // Deduct booked seats from available seats and save event
    event.availableSeats = remainingSeats - seatsToBook;
    await event.save();

    // Update booking status and payment status, then save
    booking.status = "confirmed";
    booking.paymentStatus = paymentStatus;
    await booking.save();

    // Return success response with booking and seat details
    return res.status(200).json({
      success: true,
      message: "Booking confirmed successfully.",
      requestedSeats: seatsToBook,
      remainingSeatsAfterBooking: event.availableSeats,
      booking,
    });
  } catch (error) {
    // Handle unexpected server errors
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 5. CANCEL BOOKING

const cancelBooking = async (req, res) => {
  try {
    // Get booking ID from URL parameters
    const { id } = req.params;

    // Find booking by ID
    const booking = await Booking.findById(id).populate('eventId');

    // Check if booking exists
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    // Check whether booking belongs to logged-in user
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to cancel this booking.",
      });
    }

    // Prevent cancelling an already cancelled booking
    if (booking.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking is already cancelled.",
      });
    }

    // Find associated event
    const event = await Event.findById(booking.event);

    // Restore available seats
    if (event) {
      event.availableSeats += booking.seats;
      await event.save();
    }

    // Update booking status
    booking.status = "cancelled";

    // Save cancelled booking
    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully.",
      booking,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// EXPORT ALL BOOKING CONTROLLERS

export {
  bookEvent,
  getAllBookingEvents,
  getMyBooking,
  confirmBooking,
  cancelBooking,
};
