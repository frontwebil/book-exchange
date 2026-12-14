import { useState } from "react";
import { BookOpen, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useAdminBooks } from "@/hooks/use-admin-books";
import { useAdminUsers } from "@/hooks/use-admin-users";
import type { AdminBook } from "@/types/types";

import { AdminEmpty, AdminLoading } from "@/components/admin/admin-states";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { matchesSearch } from "@/components/admin/matches-search";
import { AdminAddBookDialog } from "./add-book-dialog";
import { BooksTable } from "./books-table";
import { AdminDeleteBookDialog } from "./delete-book-dialog";
import { AdminEditBookDialog } from "./edit-book-dialog";

export function BooksTab() {
  const { books, setBooks, loading } = useAdminBooks();
  const { users, loading: usersLoading } = useAdminUsers();

  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<AdminBook | null>(null);
  const [deletingBook, setDeletingBook] = useState<AdminBook | null>(null);

  const visibleBooks = books.filter((book) =>
    matchesSearch(search, book.name, book.author, book.owner.fullName),
  );

  const summary = loading
    ? "Loading books..."
    : `${visibleBooks.length} of ${books.length} books`;

  const openEdit = (book: AdminBook) => {
    setEditingBook(book);
    setEditOpen(true);
  };

  const handleAdd = (book: AdminBook) => {
    setBooks((prev) => [book, ...prev]);
    toast.add({ type: "success", description: "Book added" });
    setAddOpen(false);
  };

  const handleEdit = (updated: AdminBook) => {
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
      <AdminToolbar
        search={search}
        onSearchChange={setSearch}
        placeholder="Search by title, author or owner"
        summary={summary}
      >
        <Button onClick={() => setAddOpen(true)} disabled={usersLoading}>
          <Plus data-icon="inline-start" />
          Add book
        </Button>
      </AdminToolbar>

      <BooksList
        loading={loading}
        searching={search.trim() !== ""}
        books={visibleBooks}
        onEdit={openEdit}
        onDelete={setDeletingBook}
      />

      <AdminAddBookDialog
        open={addOpen}
        users={users}
        onOpenChange={setAddOpen}
        onSubmit={handleAdd}
      />

      <AdminEditBookDialog
        book={editingBook}
        open={editOpen}
        users={users}
        onOpenChange={setEditOpen}
        onSubmit={handleEdit}
      />

      <AdminDeleteBookDialog
        book={deletingBook}
        onClose={() => setDeletingBook(null)}
        onDeleted={handleDelete}
      />
    </div>
  );
}

interface BooksListProps {
  loading: boolean;
  searching: boolean;
  books: AdminBook[];
  onEdit: (book: AdminBook) => void;
  onDelete: (book: AdminBook) => void;
}

function BooksList({
  loading,
  searching,
  books,
  onEdit,
  onDelete,
}: BooksListProps) {
  if (loading) return <AdminLoading />;

  if (books.length === 0) {
    return (
      <AdminEmpty
        icon={BookOpen}
        title={searching ? "No books found" : "No books yet"}
        description={
          searching
            ? "Try a different title, author or owner."
            : "Use \"Add book\" to create the first one."
        }
      />
    );
  }

  return <BooksTable books={books} onEdit={onEdit} onDelete={onDelete} />;
}
