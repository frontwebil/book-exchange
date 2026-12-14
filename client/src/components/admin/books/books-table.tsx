import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AdminBook } from "@/types/types";

import { BookRow } from "./book-row";

interface BooksTableProps {
  books: AdminBook[];
  onEdit: (book: AdminBook) => void;
  onDelete: (book: AdminBook) => void;
}

export function BooksTable({ books, onEdit, onDelete }: BooksTableProps) {
  return (
    <div className="rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Book</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {books.map((book) => (
            <BookRow
              key={book.id}
              book={book}
              onEdit={() => onEdit(book)}
              onDelete={() => onDelete(book)}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
