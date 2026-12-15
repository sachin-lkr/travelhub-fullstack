import express from "express";
import cookieParser from "cookie-parser";
/* import all the routes here */
import authRouter from "./routes/authRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js"
import eventRouter from "./routes/eventRoutes.js"

const app = express();


app.use(cookieParser());

app.use(express.json());

//   using all the routes here
app.use("/api/auth", authRouter);
app.use("/api/event",eventRouter);
app.use("/api/booking",bookingRouter)


export default app;
