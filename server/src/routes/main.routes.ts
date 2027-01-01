import { Router, type Request, type Response } from "express";
import authRoute from "./auth.route.js";
import userRoute from "./user.route.js";

const mainRoutes = Router();
mainRoutes.use("/auth", authRoute);
mainRoutes.use("/user", userRoute)

mainRoutes.get("/", (req: Request, res: Response) => {
  res.json("Ola mundo");
});

export default mainRoutes;
