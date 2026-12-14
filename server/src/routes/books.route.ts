import { Router } from "express";
import { optionalAuth, requireAuth } from "../middleware/auth.middleware.js";
import { prisma } from "../config/prisma.js";
import type { Prisma } from "../generated/prisma/client.js";

const router = Router();

router.get("/all", optionalAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";
    const sort =
      req.query.sort === "name-asc" || req.query.sort === "name-desc"
        ? req.query.sort
        : null;
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));

    console.log({ search, sort, page, limit });

    const where: Prisma.BookWhereInput = {};

    if (userId) {
      where.ownerId = { not: userId };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { author: { contains: search, mode: "insensitive" } },
      ];
    }

    let orderBy: Prisma.BookOrderByWithRelationInput[] = [
      { createdAt: "desc" },
      { id: "asc" },
    ];

    if (sort === "name-asc") orderBy = [{ name: "asc" }, { id: "asc" }];
    if (sort === "name-desc") orderBy = [{ name: "desc" }, { id: "asc" }];

    const [books, total] = await prisma.$transaction([
      prisma.book.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          name: true,
          author: true,
          photo: true,
          description: true,
          owner: { select: { id: true, fullName: true } },
        },
      }),
      prisma.book.count({ where }),
    ]);

    res.json({
      books,
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (error) {
    console.error("Get all books error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/my", requireAuth, async (req, res) => {
  try {
    const books = await prisma.book.findMany({
      where: { ownerId: req.user!.userId },
      select: {
        id: true,
        name: true,
        author: true,
        photo: true,
        description: true,
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ books });
  } catch (error) {
    console.error("Get books error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/:id", optionalAuth, async (req, res) => {
  try {
    const book = await prisma.book.findUnique({
      where: { id: req.params.id },
      select: {
        id: true,
        name: true,
        author: true,
        photo: true,
        description: true,
        owner: {
          select: {
            id: true,
            fullName: true,
            email: Boolean(req.user),
          },
        },
      },
    });

    if (!book) {
      res.status(404).json({ message: "Book not found" });
      return;
    }

    res.json({ book });
  } catch (error) {
    console.error("Get book error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.use(requireAuth);

router.post("/", async (req, res) => {
  try {
    const { name, author, photo, description } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Title is required" });
      return;
    }

    if (typeof author !== "string" || !author.trim()) {
      res.status(400).json({ message: "Author is required" });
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
        ownerId: req.user!.userId,
      },
      select: {
        id: true,
        name: true,
        author: true,
        photo: true,
        description: true,
      },
    });

    res.status(201).json({ book });
  } catch (error) {
    console.error("Create book error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { name, author, photo, description } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Title is required" });
      return;
    }

    if (typeof author !== "string" || !author.trim()) {
      res.status(400).json({ message: "Author is required" });
      return;
    }

    const existing = await prisma.book.findFirst({
      where: { id: req.params.id, ownerId: req.user!.userId },
    });

    if (!existing) {
      res.status(404).json({ message: "Book not found" });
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
      },
      select: {
        id: true,
        name: true,
        author: true,
        photo: true,
        description: true,
      },
    });

    res.json({ book });
  } catch (error) {
    console.error("Update book error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const existing = await prisma.book.findFirst({
      where: { id: req.params.id, ownerId: req.user!.userId },
    });

    if (!existing) {
      res.status(404).json({ message: "Book not found" });
      return;
    }

    await prisma.book.delete({ where: { id: existing.id } });

    res.status(204).end();
  } catch (error) {
    console.error("Delete book error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
