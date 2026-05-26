import dotenv from "dotenv";
dotenv.config();
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

type tokenReturn = {
  user: string;
} & JwtPayload;

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.headers.authorization as string;

  try {
    const user = (await jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    )) as tokenReturn;

    req.body.user_id = user.user;
    next();
  } catch (error) {
    return res.status(401).json({
      message: error,
    });
  }
}
