import { compare, hash } from "bcrypt-ts";
import type { RequestHandler } from "express";
import userService from "../services/user.service.js";
import { createJwt } from "../config/jwt.js";

class AuthController {
  public static signin: RequestHandler = async (req, res) => {
    const { email, password } = req.body as {
      email: string;
      password: string;
    };

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Dados inválidos",
      });
    }

    const user = await userService.getUserByEmail(email.trim());

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Email ou password incorretos",
      });
    }

    const verifyPass = await compare(password, user.password);

    if (!verifyPass) {
      return res.status(401).json({
        success: false,
        message: "Email ou password incorretos",
      });
    }

    const token = createJwt({
      id: user.id,
      name: user.name,
      email: user.email,
    });

    return res.status(200).json({
      success: true,
      token,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        telefone: user.telefone,
      },
    });
  };

  public static signup: RequestHandler = async (req, res) => {
    const { name, email, password, telefone } = req.body as {
      name: string;
      email: string;
      password: string;
      telefone: string;
    };

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof telefone !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !telefone.trim() ||
      !password.trim() ||
      password.trim().length < 7
    ) {
      return res.status(400).json({
        success: false,
        message: "Dados inválidos",
      });
    }

    const hasPassword = await hash(password.trim(), 10);

    const user = await userService.create({
      email: email.trim(),
      name: name.trim(),
      password: hasPassword,
      telefone: telefone.trim(),
    });

    if (!user) {
      return res.status(500).json({
        success: false,
        message: "Erro interno do servidor.",
      });
    }

    const token = createJwt({
      id: user.id,
      name: user.name,
      email: user.email,
    });

    return res.status(201).json({
      success: true,
      token,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        telefone: user.telefone,
      },
    });
  };
}

export default AuthController;
