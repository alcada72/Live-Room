import type { RequestHandler } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import env from "../shared/env.js";
import userService from "../services/user.service.js";

const AuthMiddleware: RequestHandler = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        success: false,
        message: "Utilizador não autenticado",
      });
    }

    const [scheme, token] = authorization.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({
        success: false,
        message: "Token inválido",
      });
    }

    const decoded = jwt.verify(token, env.JWT_SECRET as string) as JwtPayload;

    if (!decoded.sub || typeof decoded.sub !== "string") {
      return res.status(401).json({
        success: false,
        message: "Token inválido",
      });
    }

    const user = await userService.getUser(decoded.sub);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Utilizador não encontrado",
      });
    }

    req.user = user;

    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Sessão inválida ou expirada",
    });
  }
};

export default AuthMiddleware;
