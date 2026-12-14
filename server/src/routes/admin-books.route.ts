import { Router } from "express";
import { requireAdmin, requireAuth } from "../middleware/auth.middleware.js";
import { prisma } from "../config/prisma.js";

const router = Router();

router.use(requireAuth, requireAdmin);

router.get("/", async (req, res) => {
  try {
    const books = await prisma.book.findMany({
      select: {
        id: true,
        name: true,
        author: true,
        photo: true,
        description: true,
        owner: { select: { id: true, fullName: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ books });
  } catch (error) {
    console.error("Admin get books error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, author, photo, description, ownerId } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Title is required" });
      return;
    }

    if (typeof author !== "string" || !author.trim()) {
      res.status(400).json({ message: "Author is required" });
      return;
    }

    if (typeof ownerId !== "string") {
      res.status(400).json({ message: "Owner is required" });
      return;
    }

    const owner = await prisma.user.findUnique({
      where: { id: ownerId },
      select: { id: true },
    });

    if (!owner) {
      res.status(400).json({ message: "Owner not found" });
      return;
    }

    const book = await prisma.book.create({
      data: {
        name: name.trim(),
        author: author.trim(),
        photo: typeof photo === "string" ? photo.trim() : "",
        description:
          typeof description === "string" && description.trim()
            ? description.trim()
            : null,
        ownerId: owner.id,
      },
      select: {
        id: true,
        name: true,
        author: true,
        photo: true,
        description: true,
        owner: { select: { id: true, fullName: true, email: true } },
      },
    });

    res.status(201).json({ book });
  } catch (error) {
    console.error("Admin create book error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { name, author, photo, description, ownerId } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Title is required" });
      return;
    }

    if (typeof author !== "string" || !author.trim()) {
      res.status(400).json({ message: "Author is required" });
      return;
    }

    if (typeof ownerId !== "string") {
      res.status(400).json({ message: "Owner is required" });
      return;
    }

    const existing = await prisma.book.findUnique({
      where: { id: req.params.id },
    });

    if (!existing) {
      res.status(404).json({ message: "Book not found" });
      return;
    }

    const owner = await prisma.user.findUnique({
      where: { id: ownerId },
      select: { id: true },
    });

    if (!owner) {
      res.status(400).json({ message: "Owner not found" });
      return;
    }

    const book = await prisma.book.update({
      where: { id: existing.id },
      data: {
        name: name.trim(),
        author: author.trim(),
        photo: typeof photo === "string" ? photo.trim() : "",
        description:
          typeof description === "string" && description.trim()
            ? description.trim()
            : null,
        ownerId: owner.id,
      },
      select: {
        id: true,
        name: true,
        author: true,
        photo: true,
        description: true,
        owner: { select: { id: true, fullName: true, email: true } },
      },
    });

    res.json({ book });
  } catch (error) {
    console.error("Admin update book error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { count } = await prisma.book.deleteMany({
      where: { id: req.params.id },
    });

    if (!count) {
      res.status(404).json({ message: "Book not found" });
      return;
    }

    res.status(204).end();
  } catch (error) {
    console.error("Admin delete book error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
