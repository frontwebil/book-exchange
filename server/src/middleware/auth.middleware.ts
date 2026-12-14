import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma.js";

declare global {
  namespace Express {
    interface Request {
      user?: { userId: string; role: "USER" | "ADMIN" };
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const token = header.slice(7);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!);

    if (typeof payload === "string") {
      res.status(401).json({ message: "Invalid token payload" });
      return;
    }

    req.user = { userId: payload.userId, role: payload.role };

    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

export function optionalAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (header?.startsWith("Bearer ")) {
    try {
      const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET!);

      if (typeof payload !== "string") {
        req.user = { userId: payload.userId, role: payload.role };
      }
    } catch {}
  }

  next();
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const user = await prisma.user.findUnique({
    where: { id: req.user.userId },
    select: { role: true },
  });

  if (!user) {
    res.status(401).json({ message: "User no longer exists" });
    return;
  }

  if (user.role !== "ADMIN") {
    res.status(403).json({ message: "Forbidden" });
    return;
  }

  next();
}
