import { useState } from "react";
import { BookOpen, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useMyBooks } from "@/hooks/use-my-books";
import type { UserBook } from "@/types/types";

import { AddBookDialog } from "./add-book-dialog";
import { DeleteBookDialog } from "./delete-book-dialog";
import { EditBookDialog } from "./edit-book-dialog";
import { MyBookCard } from "./my-book-card";

const getSummary = (loading: boolean, count: number) => {
  if (loading) return "Loading your books...";
  if (count === 0) return "You have no books yet";
  return `You have ${count} book${count === 1 ? "" : "s"} to exchange`;
};

export function MyBooksTab() {
  const { books, setBooks, loading } = useMyBooks();

  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<UserBook | null>(null);
  const [deletingBook, setDeletingBook] = useState<UserBook | null>(null);

  const openAdd = () => setAddOpen(true);

  const openEdit = (book: UserBook) => {
    setEditingBook(book);
    setEditOpen(true);
  };

  const handleAdd = (book: UserBook) => {
    setBooks((prev) => [book, ...prev]);
    toast.add({ type: "success", description: "Book added" });
    setAddOpen(false);
  };

  const handleEdit = (updated: UserBook) => {
    setBooks((prev) =>
      prev.map((book) => (book.id === updated.id ? updated : book)),
    );
    toast.add({ type: "success", description: "Book updated" });
    setEditOpen(false);
  };

  const handleDelete = (id: string) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
    toast.add({ type: "success", description: "Book deleted" });
    setDeletingBook(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-muted-foreground">
          {getSummary(loading, books.length)}
        </p>
        <Button onClick={openAdd}>
          <Plus data-icon="inline-start" />
          Add book
        </Button>
      </div>

      <MyBooksList
        loading={loading}
        books={books}
        onAdd={openAdd}
        onEdit={openEdit}
        onDelete={setDeletingBook}
      />

      <AddBookDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onSubmit={handleAdd}
      />

      <EditBookDialog
        book={editingBook}
        open={editOpen}
        onOpenChange={setEditOpen}
        onSubmit={handleEdit}
      />

      <DeleteBookDialog
        book={deletingBook}
        onClose={() => setDeletingBook(null)}
        onDeleted={handleDelete}
      />
    </div>
  );
}

interface MyBooksListProps {
  loading: boolean;
  books: UserBook[];
  onAdd: () => void;
  onEdit: (book: UserBook) => void;
  onDelete: (book: UserBook) => void;
}

function MyBooksList({
  loading,
  books,
  onAdd,
  onEdit,
  onDelete,
}: MyBooksListProps) {
  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <Spinner className="size-10 text-muted-foreground" />
      </div>
    );
  }

  if (books.length === 0) return <EmptyState onAdd={onAdd} />;

  return (
    <div className="grid grid-cols-4 gap-4">
      {books.map((book) => (
        <MyBookCard
          key={book.id}
          book={book}
          onEdit={() => onEdit(book)}
          onDelete={() => onDelete(book)}
        />
      ))}
    </div>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed py-16 text-center">
      <BookOpen className="size-10 text-muted-foreground" />
      <div>
        <p className="font-medium">No books yet</p>
        <p className="text-muted-foreground">
          Add the first book you want to exchange.
        </p>
      </div>
      <Button variant="outline" onClick={onAdd}>
        <Plus data-icon="inline-start" />
        Add book
      </Button>
    </div>
  );
}
