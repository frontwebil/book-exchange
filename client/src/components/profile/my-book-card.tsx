import { Pencil, Trash2 } from "lucide-react";

import { BookCover } from "@/components/book/book-cover";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { UserBook } from "@/types/types";

interface MyBookCardProps {
  book: UserBook;
  onEdit: () => void;
  onDelete: () => void;
}

export function MyBookCard({ book, onEdit, onDelete }: MyBookCardProps) {
  return (
    <Card className="pt-0">
      <BookCover photo={book.photo} title={book.name} className="rounded-t-xl" />
      <CardHeader>
        <CardTitle className="line-clamp-1">{book.name}</CardTitle>
        <CardDescription className="line-clamp-1">{book.author}</CardDescription>
      </CardHeader>
      <CardFooter className="gap-2">
        <Button variant="outline" size="sm" className="flex-1" onClick={onEdit}>
          <Pencil data-icon="inline-start" />
          Edit
        </Button>
        <Button
          variant="destructive"
          size="sm"
          className="flex-1"
          onClick={onDelete}
        >
          <Trash2 data-icon="inline-start" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
