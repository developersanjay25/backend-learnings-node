import { Request, Response } from "express";
import { createUser } from "./register.service";
import bcrpt from "bcrypt";

async function register(req: Request, res: Response) {
  try {
    const password = await bcrpt.hash(req.body.password, 10);
    await createUser({ ...req.body, password });
    return res.status(201).json({
      message: "User Created Succcessfully.",
    });
  } catch (e) {
    return res.status(500).json({
      error: "Server error",
      e,
    });
  }
}

export default register;
