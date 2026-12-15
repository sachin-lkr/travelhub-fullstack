
import Event from "../models/eventModel.js";


//  GET ALL EVENTS (With Filters)


const getAllEvents = async (req, res) => {
  try {
    // Empty object to store filter conditions
    const filter = {};

    // Check if category is provided in query parameters
    if (req.query.category) {
      filter.category = req.query.category;
    }

    // Check if ticketPrice is provided in query parameters
    if (req.query.ticketPrice) {
      filter.ticketPrice = req.query.ticketPrice;
    }

    // Fetch all events from MongoDB
    const events = await Event.find();

    // Send all events as JSON response
    res.json(events);

  } catch (error) {
    // Handle server errors
    req.status(500).json({ error: error.message });
  }
};


//  GET EVENT BY ID


const getEventById = async (req, res) => {
  try {
    // Get event ID from URL parameters
    const event = await Event.findById(req.params.id);

    // Check if event exists
    if (!event) {
      return res.status(404).json({
        error: "event not found"
      });
    }

    // Send the found event as JSON response
    res.json(event);

  } catch (error) {
    // Handle server errors
    res.status(500).json({error:error.message});
  }
};


//  CREATE NEW EVENT


const createEvent = async (req, res) => {
  try {
    // Get event details from request body
    const {
      title,
      description,
      date,
      location,
      category,
      totalSeats,
      ticketPrice,
      imageUrl,
    } = req.body;

    // Check whether all required fields are provided
    if (
      !title ||
      !description ||
      !date ||
      !location ||
      !category ||
      totalSeats == null ||
      ticketPrice == null ||
      !imageUrl
    ) {
      // Return 400 if any required field is missing
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // Validate total seats and ticket price
    if (totalSeats <= 0 || ticketPrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid seats or ticket price.",
      });
    }

    // Check whether the provided date is valid
    if (Number.isNaN(new Date(date).getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid event date.",
      });
    }

    // Create a new event document in MongoDB
    const event = await Event.create({
      title,
      description,
      date,
      location,
      category,
      totalSeats,

      // Initially, all seats are available
      availableSeats: totalSeats,

      ticketPrice,
      imageUrl,

      // Store the ID of the logged-in user
      createdBy: req.user._id,
    });

    // Return success response with created event
    return res.status(201).json({
      success: true,
      message: "Event created successfully.",
      event,
    });

  } catch (error) {
    // Handle server errors
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



//  UPDATE EXISTING EVENT


const updateEvent = async (req, res) => {
  try {
    // Get event ID from URL parameters
    const { id } = req.params;

    // Get updated fields from request body
    const {
      title,
      description,
      date,
      location,
      category,
      totalSeats,
      ticketPrice,
      imageUrl,
    } = req.body;

    // Find the existing event using its ID
    const event = await Event.findById(id);

    // Check whether event exists
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    // Update only those fields provided by the client
    if (title !== undefined) event.title = title;
    if (description !== undefined) event.description = description;
    if (date !== undefined) event.date = date;
    if (location !== undefined) event.location = location;
    if (category !== undefined) event.category = category;
    if (ticketPrice !== undefined) event.ticketPrice = ticketPrice;
    if (imageUrl !== undefined) event.imageUrl = imageUrl;

    // Update total seats if provided
    if (totalSeats !== undefined) {

      // Calculate how many seats are already booked
      const bookedSeats = event.totalSeats - event.availableSeats;

      // Prevent total seats from becoming less than booked seats
      if (totalSeats < bookedSeats || totalSeats <= 0) {
        return res.status(400).json({
          success: false,
          message: "Total seats cannot be less than booked seats.",
        });
      }

      // Update total seats
      event.totalSeats = totalSeats;

      // Calculate remaining available seats
      event.availableSeats = totalSeats - bookedSeats;
    }

    // Save updated event in MongoDB
    await event.save();

    // Return success response
    return res.status(200).json({
      success: true,
      message: "Event updated successfully.",
      event,
    });

  } catch (error) {
    // Handle server errors
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



//  DELETE EVENT


const deleteEvent = async (req, res) => {
  try {
    // Get event ID from URL parameters
    const { id } = req.params;

    // Find event using its ID
    const event = await Event.findById(id);

    // Check whether event exists
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    // Find and delete event from MongoDB
    await Event.findByIdAndDelete(id);

    // Return success response
    return res.status(200).json({
      success: true,
      message: "Event deleted successfully.",
    });

  } catch (error) {
    // Handle server errors
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};