import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import { prisma } from "../config/prisma.js";

const router = Router();

router.use(requireAuth);

router.patch("/", async (req, res) => {
  try {
    const { fullName } = req.body;

    if (typeof fullName !== "string" || !fullName.trim()) {
      res.status(400).json({ message: "Name is required" });
      return;
    }

    if (fullName.trim().length > 100) {
      res.status(400).json({ message: "Name is too long (max 100 characters)" });
      return;
    }

    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { fullName: fullName.trim() },
      select: { id: true, fullName: true, email: true, role: true },
    });

    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    console.error("Edit profile error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
