import {Router} from "express"
import {authUser,admin} from "../middleware/authMiddleware.js"
import {getAllEvents,getEventById, createEvent,updateEvent,deleteEvent}from "../controllers/eventController.js"

const eventRouter = Router();

//get All Events routes
eventRouter.get("/",getAllEvents);

//get Event by Id routes
eventRouter.get("/:id",getEventById);

//Create Events routes (Admin Only)
eventRouter.post("/",authUser,admin,createEvent);

//Update event routes (Admin only)
eventRouter.put("/:id",authUser,admin,updateEvent);

//Delete event routes (Admin only)
eventRouter.delete("/:id",authUser,admin,deleteEvent);

export default eventRouter;


