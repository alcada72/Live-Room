import type { RequestHandler } from "express";

class UserController {
  public static me: RequestHandler = async (req, res) => {
    const user = req.user;

    res.json({ success: true, data: user });
  };
}

export default UserController;
