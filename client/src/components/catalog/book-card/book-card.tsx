import { BookOpen, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CatalogBook } from "@/types/types";
import { Link } from "react-router";

export function BookCard({ book }: { book: CatalogBook }) {
  return (
    <Card className="mx-auto w-full max-w-sm pt-0">
      {book.photo ? (
        <img
          src={book.photo}
          alt={book.name}
          className="aspect-[3/4] w-full rounded-t-xl object-cover"
        />
      ) : (
        <div className="flex aspect-[3/4] w-full items-center justify-center rounded-t-xl bg-muted text-muted-foreground">
          <BookOpen className="size-10" />
        </div>
      )}
      <CardHeader className="text-left">
        <CardTitle className="line-clamp-1">{book.name}</CardTitle>
        <CardDescription className="line-clamp-1">
          {book.author}
        </CardDescription>
        <CardDescription className="flex items-center gap-1.5">
          <User className="size-3.5" />
          {book.owner.fullName}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Link className="w-full" to={`/books/${book.id}`}>
          <Button  className="w-full">View Book</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
