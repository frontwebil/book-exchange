import { cn } from "cn";
import { User } from "lucide-react";
import { Link } from "react-router";

import { BookCover } from "@/components/book/book-cover";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CatalogBook } from "@/types/types";

export function BookCard({ book }: { book: CatalogBook }) {
  return (
    <Card className="pt-0">
      <BookCover photo={book.photo} title={book.name} className="rounded-t-xl" />
      <CardHeader>
        <CardTitle className="line-clamp-1">{book.name}</CardTitle>
        <CardDescription className="line-clamp-1">{book.author}</CardDescription>
        <CardDescription className="flex items-center gap-1.5">
          <User className="size-3.5" />
          {book.owner.fullName}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Link
          to={`/books/${book.id}`}
          className={cn(buttonVariants(), "w-full")}
        >
          View book
        </Link>
      </CardFooter>
    </Card>
  );
}
