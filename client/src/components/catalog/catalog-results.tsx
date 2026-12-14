import { BookOpen } from "lucide-react";

import { Spinner } from "@/components/ui/spinner";
import type { CatalogBook } from "@/types/types";

import { BookCard } from "./book-card";

interface CatalogResultsProps {
  loading: boolean;
  books: CatalogBook[];
  search: string;
}

export function CatalogResults({ loading, books, search }: CatalogResultsProps) {
  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <Spinner className="size-10 text-muted-foreground" />
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="mt-10 flex flex-col items-center gap-3 rounded-xl border border-dashed py-16 text-center">
        <BookOpen className="size-10 text-muted-foreground" />
        <p className="text-muted-foreground">
          {search
            ? `No books found for "${search}"`
            : "No books to exchange yet"}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-6 pt-10">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
