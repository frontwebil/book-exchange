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
import { createMyBook } from "@/lib/api/my-books";
import { getErrorMessage } from "@/lib/get-error-message";
import type { UserBook, UserBookInput } from "@/types/types";

import { BookFormFields } from "./book-form-fields";

const emptyBook: UserBookInput = {
  name: "",
  author: "",
  photo: "",
  description: "",
};

interface AddBookDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (book: UserBook) => void;
}

export function AddBookDialog({
  open,
  onOpenChange,
  onSubmit,
}: AddBookDialogProps) {
  const [loading, setLoading] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (loading) return;
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={!loading}>
        <DialogHeader>
          <DialogTitle>Add a book</DialogTitle>
          <DialogDescription>
            Add a book you are ready to exchange.
          </DialogDescription>
        </DialogHeader>
        <AddBookForm
          loading={loading}
          setLoading={setLoading}
          onSubmit={onSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}

interface AddBookFormProps {
  loading: boolean;
  setLoading: (loading: boolean) => void;
  onSubmit: (book: UserBook) => void;
}

function AddBookForm({ loading, setLoading, onSubmit }: AddBookFormProps) {
  const [values, setValues] = useState<UserBookInput>(emptyBook);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);
      onSubmit(await createMyBook(values));
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, "Failed to add book"),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <BookFormFields
        idPrefix="add-book"
        values={values}
        disabled={loading}
        onChange={setValues}
      />
      <FormDialogFooter
        loading={loading}
        submitLabel="Add book"
        loadingLabel="Adding..."
      />
    </form>
  );
}
