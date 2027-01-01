import jwt from "jsonwebtoken";
import env from "../shared/env.js";
import type { RequestHandler } from "express";

export function createJwt(user: User) {
  return jwt.sign(user, env.JWT_SECRET as string, {
    subject: user.id,
    expiresIn: "7d",
  });
}

