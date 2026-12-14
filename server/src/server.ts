import "dotenv/config";

import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.route.js";
import booksRouter from "./routes/books.route.js";
import profileRouter from "./routes/profile.route.js";
import userRouter from "./routes/user.route.js";
import adminUsersRouter from "./routes/admin-users.route.js";
import adminBooksRouter from "./routes/admin-books.route.js";

const app = express();

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());

app.get("/api/test", async (req, res) => {
  try {
    res.status(200).json({
      message: "Server are working",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Database connection failed",
    });
  }
});

app.use("/api/auth", authRouter);

app.use("/api/books", booksRouter);

app.use("/api/profile", profileRouter);
app.use("/api/user", userRouter);

app.use("/api/admin/users", adminUsersRouter);
app.use("/api/admin/books", adminBooksRouter);

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
