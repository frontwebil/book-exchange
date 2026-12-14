import { Router } from "express";

import { prisma } from "../config/prisma.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { exchangeRequestEmail } from "../utils/exchange-request-email.js";
import { sendEmail } from "../utils/mailer.js";

const router = Router();

const bookUrl = (id: string) => `${process.env.CLIENT_URL}/books/${id}`;

router.use(requireAuth);

router.post("/send-request", async (req, res) => {
  try {
    const { bookId } = req.body;
    const senderId = req.user!.userId;

    if (typeof bookId !== "string" || !bookId.trim()) {
      res.status(400).json({ message: "Book id is required" });
      return;
    }

    const requestedBook = await prisma.book.findUnique({
      where: { id: bookId },
      select: {
        id: true,
        name: true,
        ownerId: true,
        owner: { select: { email: true } },
      },
    });

    if (!requestedBook) {
      res.status(404).json({ message: "Book not found" });
      return;
    }

    if (requestedBook.ownerId === senderId) {
      res
        .status(400)
        .json({ message: "You cannot request an exchange for your own book" });
      return;
    }

    const sender = await prisma.user.findUnique({
      where: { id: senderId },
      select: {
        fullName: true,
        email: true,
        books: { select: { id: true, name: true } },
      },
    });

    if (!sender) {
      res.status(401).json({ message: "User no longer exists" });
      return;
    }

    const email = exchangeRequestEmail({
      senderName: sender.fullName,
      senderEmail: sender.email,
      requestedBook: {
        name: requestedBook.name,
        url: bookUrl(requestedBook.id),
      },
      offeredBooks: sender.books.map((book) => ({
        name: book.name,
        url: bookUrl(book.id),
      })),
    });

    await sendEmail({
      to: requestedBook.owner.email,
      replyTo: sender.email,
      ...email,
    });

    res.json({ message: "Request sent successfully" });
  } catch (error) {
    console.error("Send request error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
