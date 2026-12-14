import { Router } from "express";
import bcrypt from "bcrypt";
import { requireAdmin, requireAuth } from "../middleware/auth.middleware.js";
import { prisma } from "../config/prisma.js";
import { Prisma } from "../generated/prisma/client.js";

const router = Router();

router.use(requireAuth, requireAdmin);

router.get("/", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
        _count: { select: { books: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({
      users: users.map(({ _count, ...user }) => ({
        ...user,
        booksCount: _count.books,
      })),
    });
  } catch (error) {
    console.error("Admin get users error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;

    if (typeof fullName !== "string" || !fullName.trim()) {
      res.status(400).json({ message: "Name is required" });
      return;
    }

    if (fullName.trim().length > 100) {
      res.status(400).json({ message: "Name is too long (max 100 characters)" });
      return;
    }

    if (typeof email !== "string" || !email.includes("@")) {
      res.status(400).json({ message: "A valid email is required" });
      return;
    }

    if (typeof password !== "string" || password.length < 8) {
      res
        .status(400)
        .json({ message: "Password must be at least 8 characters" });
      return;
    }

    if (role !== "USER" && role !== "ADMIN") {
      res.status(400).json({ message: "Role must be USER or ADMIN" });
      return;
    }

    const user = await prisma.user.create({
      data: {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        password: await bcrypt.hash(password, 10),
        role,
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    res.status(201).json({ user: { ...user, booksCount: 0 } });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      res.status(409).json({ message: "Email is already registered" });
      return;
    }

    console.error("Admin create user error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { fullName, email, role } = req.body;

    if (typeof fullName !== "string" || !fullName.trim()) {
      res.status(400).json({ message: "Name is required" });
      return;
    }

    if (fullName.trim().length > 100) {
      res.status(400).json({ message: "Name is too long (max 100 characters)" });
      return;
    }

    if (typeof email !== "string" || !email.includes("@")) {
      res.status(400).json({ message: "A valid email is required" });
      return;
    }

    if (role !== "USER" && role !== "ADMIN") {
      res.status(400).json({ message: "Role must be USER or ADMIN" });
      return;
    }

    if (req.params.id === req.user!.userId && role !== "ADMIN") {
      res.status(400).json({ message: "You can't remove your own admin role" });
      return;
    }

    const { _count, ...user } = await prisma.user.update({
      where: { id: req.params.id },
      data: {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        role,
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
        _count: { select: { books: true } },
      },
    });

    res.json({ user: { ...user, booksCount: _count.books } });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        res.status(404).json({ message: "User not found" });
        return;
      }

      if (error.code === "P2002") {
        res.status(409).json({ message: "Email is already registered" });
        return;
      }
    }

    console.error("Admin update user error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    if (req.params.id === req.user!.userId) {
      res.status(400).json({ message: "You can't delete your own account" });
      return;
    }

    const { count } = await prisma.user.deleteMany({
      where: { id: req.params.id },
    });

    if (!count) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(204).end();
  } catch (error) {
    console.error("Admin delete user error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
