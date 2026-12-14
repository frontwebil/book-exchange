import { Link } from "react-router";

import { TableCell, TableRow } from "@/components/ui/table";
import type { AdminBook } from "@/types/types";

import { RowActions } from "@/components/admin/row-actions";
import { BookThumb } from "./book-thumb";

interface BookRowProps {
  book: AdminBook;
  onEdit: () => void;
  onDelete: () => void;
}

export function BookRow({ book, onEdit, onDelete }: BookRowProps) {
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <BookThumb photo={book.photo} title={book.name} />
          <div className="flex flex-col">
            <Link
              to={`/books/${book.id}`}
              className="font-medium underline-offset-4 hover:underline"
            >
              {book.name}
            </Link>
            <span className="text-xs text-muted-foreground">{book.author}</span>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-col">
          <span>{book.owner.fullName}</span>
          <span className="text-xs text-muted-foreground">
            {book.owner.email}
          </span>
        </div>
      </TableCell>
      <TableCell>
        <RowActions itemName={book.name} onEdit={onEdit} onDelete={onDelete} />
      </TableCell>
    </TableRow>
  );
}
