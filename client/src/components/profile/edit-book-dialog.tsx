import { useState } from "react";

import { FormDialogFooter } from "@/components/form-dialog-footer/form-dialog-footer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { updateMyBook } from "@/lib/api/my-books";
import { getErrorMessage } from "@/lib/get-error-message";
import type { UserBook, UserBookInput } from "@/types/types";

import { BookFormFields } from "./book-form-fields";

interface EditBookDialogProps {
  book: UserBook | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (book: UserBook) => void;
}

export function EditBookDialog({
  book,
  open,
  onOpenChange,
  onSubmit,
}: EditBookDialogProps) {
  const [loading, setLoading] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (loading) return;
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={!loading}>
        <DialogHeader>
          <DialogTitle>Edit book</DialogTitle>
          <DialogDescription>Update the details of your book.</DialogDescription>
        </DialogHeader>
        {book && (
          <EditBookForm
            key={book.id}
            book={book}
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
  book: UserBook;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  onSubmit: (book: UserBook) => void;
}

function EditBookForm({
  book,
  loading,
  setLoading,
  onSubmit,
}: EditBookFormProps) {
  const [values, setValues] = useState<UserBookInput>({
    name: book.name,
    author: book.author,
    photo: book.photo,
    description: book.description ?? "",
  });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);
      onSubmit(await updateMyBook(book.id, values));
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
        idPrefix="edit-book"
        values={values}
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
