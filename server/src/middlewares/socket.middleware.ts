import type { Socket } from "socket.io";
import userService from "../services/user.service.js";
import jwt, { type JwtPayload } from "jsonwebtoken";
import env from "../shared/env.js";

 const socketAuthMiddleware = async (
  socket: Socket,
  next: (err?: Error) => void,
) => {
  try {
    const token = socket.handshake.auth?.token;

    if (typeof token !== "string" || !token) {
      return next(new Error("Acesso negado"));
    }
    const decoded = jwt.verify(token, env.JWT_SECRET as string) as JwtPayload;

    if (!decoded.sub || typeof decoded.sub !== "string") {
      return next(new Error("Acesso negado"));
    }

    const user = await userService.getUser(decoded.sub);

    if (!user) {
      return next(new Error("Acesso negado"));
    }

    socket.data.user = user;

    return next();
  } catch (err) {
    console.error("SOCKET: Acesso negado", err);

    return next(new Error("Token inválido"));
  }
};

export default socketAuthMiddleware