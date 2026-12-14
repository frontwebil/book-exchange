import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import { prisma } from "../config/prisma.js";
import { sendEmail } from "../utils/mailer.js";
import { exchangeRequestEmail } from "../utils/exchange-request-email.js";

const router = Router();

router.use(requireAuth);

router.post("/send-request", async (req, res) => {
  try {
    const { bookId } = req.body;
    const senderId = req.user?.userId;

    if (!senderId) {
      return res.status(404).json({
        message: "Sender Id not found",
      });
    }

    const requestBook = await prisma.book.findUnique({
      where: {
        id: bookId,
      },
      select: {
        owner: true,
        name: true,
        id: true,
      },
    });

    if (!requestBook) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    const senderUser = await prisma.user.findUnique({
      where: { id: senderId },
      select: {
        fullName: true,
        email: true,
        books: true,
      },
    });

    if (!senderUser) {
      return res.status(404).json({
        message: "Sender not found",
      });
    }

    const bookUrl = (id: string) => `${process.env.CLIENT_URL}/books/${id}`;

    const email = exchangeRequestEmail({
      senderName: senderUser.fullName,
      senderEmail: senderUser.email,
      requestedBook: { name: requestBook.name, url: bookUrl(requestBook.id) },
      offeredBooks: senderUser.books.map((book) => ({
        name: book.name,
        url: bookUrl(book.id),
      })),
    });

    await sendEmail({ to: requestBook.owner.email, ...email });

    return res.status(200).json({
      message: "Request sent successfully",
    });
  } catch (error) {
    console.error("Send request error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
