import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { updateAdminBook } from "@/lib/api/admin";
import { getErrorMessage } from "@/lib/get-error-message";
import type { AdminBook, AdminBookInput, AdminUser } from "@/types/types";

import { FormDialogFooter } from "@/components/form-dialog-footer/form-dialog-footer";
import { BookFormFields } from "./book-form-fields";

interface AdminEditBookDialogProps {
  book: AdminBook | null;
  open: boolean;
  users: AdminUser[];
  onOpenChange: (open: boolean) => void;
  onSubmit: (book: AdminBook) => void;
}

export function AdminEditBookDialog({
  book,
  open,
  users,
  onOpenChange,
  onSubmit,
}: AdminEditBookDialogProps) {
  const [loading, setLoading] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (loading) return;
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={!loading}
        className="max-h-[calc(100vh-4rem)] overflow-y-auto sm:max-w-4xl"
      >
        <DialogHeader>
          <DialogTitle>Edit book</DialogTitle>
          <DialogDescription>
            Update the book details or move it to another owner.
          </DialogDescription>
        </DialogHeader>
        {book && (
          <EditBookForm
            key={book.id}
            book={book}
            users={users}
            loading={loading}
            setLoading={setLoading}
            onSubmit={onSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

interface EditBookFormProps {
  book: AdminBook;
  users: AdminUser[];
  loading: boolean;
  setLoading: (loading: boolean) => void;
  onSubmit: (book: AdminBook) => void;
}

function EditBookForm({
  book,
  users,
  loading,
  setLoading,
  onSubmit,
}: EditBookFormProps) {
  const [values, setValues] = useState<AdminBookInput>({
    name: book.name,
    author: book.author,
    photo: book.photo,
    description: book.description ?? "",
    ownerId: book.owner.id,
  });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);
      onSubmit(await updateAdminBook(book.id, values));
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, "Failed to update book"),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <BookFormFields
        idPrefix="admin-edit-book"
        values={values}
        users={users}
        disabled={loading}
        onChange={setValues}
      />
      <FormDialogFooter
        loading={loading}
        submitLabel="Save changes"
        loadingLabel="Saving..."
      />
    </form>
  );
}
