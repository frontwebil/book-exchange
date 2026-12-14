import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookOpen, Pencil, Trash2 } from "lucide-react";
import type { UserBook } from "@/types/types";
import { Button } from "@/components/ui/button";

export function MyBookCard({
  book,
  onEdit,
  onDelete,
}: {
  book: UserBook;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <Card className="pt-0">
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
      <CardHeader>
        <CardTitle className="line-clamp-1">{book.name}</CardTitle>
        <CardDescription className="line-clamp-1">
          {book.author}
        </CardDescription>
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
