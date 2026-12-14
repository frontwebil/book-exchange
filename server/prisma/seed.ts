import { readFileSync } from "node:fs";
import bcrypt from "bcrypt";
import { prisma } from "../src/config/prisma.js";

const SEED_PASSWORD = "Password123!";

interface SeedUser {
  fullName: string;
  email: string;
  books: {
    name: string;
    author: string;
    photo: string;
    description: string;
  }[];
}

const users: SeedUser[] = JSON.parse(
  readFileSync(new URL("./seed-data.json", import.meta.url), "utf8"),
);

const password = await bcrypt.hash(SEED_PASSWORD, 10);

for (const { fullName, email, books } of users) {
  const user = await prisma.user.upsert({
    where: { email },
    update: { fullName, password },
    create: { fullName, email, password },
  });

  await prisma.book.deleteMany({ where: { ownerId: user.id } });
  await prisma.book.createMany({
    data: books.map((book) => ({ ...book, ownerId: user.id })),
  });

  console.log(`${fullName}: ${books.length} books`);
}

await prisma.$disconnect();
