import { Router } from "express";
import AuthController from "../controller/auth.controller.js";

const authRoute = Router();

authRoute.post("/signin", AuthController.signin);
authRoute.post("/signup", AuthController.signup);

export default authRoute