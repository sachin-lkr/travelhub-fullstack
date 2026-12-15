import { Router } from "express";
import { registerUserController,loginUserController,logoutUserController, getMeController,} from "../controllers/authController.js";
import {authUser }from "../middleware/authMiddleware.js";

const authRouter = Router();
//Register Routes
authRouter.post("/register", registerUserController);
// login Routes
authRouter.post("/login", loginUserController);
//logout Routes
authRouter.post("/logout", logoutUserController);
// get Profile Routes
authRouter.get("/get-me", authUser, getMeController);

export default authRouter;
