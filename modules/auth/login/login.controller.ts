import dotenv from "dotenv";
dotenv.config();

import type { Request, Response } from "express";
import { findUser } from "./login.service";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export default async function loginController(req: Request, res: Response) {
  try {
    const data = await findUser(req.body);

    const isMatch = await bcrypt.compare(
      req.body.password,
      data?.rows?.[0].pass,
    );
    if (isMatch) {
      const token = await jwt.sign(
        { user: data.rows[0].email },
        process.env.JWT_SECRET as string,
        {
          expiresIn: "30m",
        },
      );
      return res.json({ token });
    }
  } catch (e) {}
  return res.json({ message: "username or password doesnt match" });
}
