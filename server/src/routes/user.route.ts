import { Router } from "express";
import AuthMiddleware from "../middlewares/auth.middleware.js";
import UserController from "../controller/user.controller.js";

const userRoute = Router();

userRoute.get("/me", AuthMiddleware, UserController.me);

export default userRoute