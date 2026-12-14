import "dotenv/config";

import express from "express";
import cors from "cors";

import adminBooksRouter from "./routes/admin-books.route.js";
import adminUsersRouter from "./routes/admin-users.route.js";
import authRouter from "./routes/auth.route.js";
import booksRouter from "./routes/books.route.js";
import profileRouter from "./routes/profile.route.js";
import userRouter from "./routes/user.route.js";

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
const PORT = process.env.PORT || 3333;

const app = express();

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/books", booksRouter);
app.use("/api/profile", profileRouter);
app.use("/api/user", userRouter);
app.use("/api/admin/users", adminUsersRouter);
app.use("/api/admin/books", adminBooksRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
