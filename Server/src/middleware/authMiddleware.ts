import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const SECRET = "SECRET";

export interface AuthRequest extends Request {
  userId?: string;
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ msg: "No token" });

  const decoded = jwt.verify(token, SECRET) as { id: string };

  req.userId = decoded.id;

  next();
};