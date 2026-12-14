import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { createAdminBook } from "@/lib/api/admin";
import { getErrorMessage } from "@/lib/get-error-message";
import type { AdminBook, AdminBookInput, AdminUser } from "@/types/types";

import { FormDialogFooter } from "@/components/form-dialog-footer/form-dialog-footer";
import { BookFormFields } from "./book-form-fields";

const emptyBook: AdminBookInput = {
  name: "",
  author: "",
  photo: "",
  description: "",
  ownerId: "",
};

interface AdminAddBookDialogProps {
  open: boolean;
  users: AdminUser[];
  onOpenChange: (open: boolean) => void;
  onSubmit: (book: AdminBook) => void;
}

export function AdminAddBookDialog({
  open,
  users,
  onOpenChange,
  onSubmit,
}: AdminAddBookDialogProps) {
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
          <DialogTitle>Add a book</DialogTitle>
          <DialogDescription>
            Create a book and assign it to a user.
          </DialogDescription>
        </DialogHeader>
        <AddBookForm
          users={users}
          loading={loading}
          setLoading={setLoading}
          onSubmit={onSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}

interface AddBookFormProps {
  users: AdminUser[];
  loading: boolean;
  setLoading: (loading: boolean) => void;
  onSubmit: (book: AdminBook) => void;
}

function AddBookForm({ users, loading, setLoading, onSubmit }: AddBookFormProps) {
  const [values, setValues] = useState<AdminBookInput>(emptyBook);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    if (!values.ownerId) {
      toast.add({ type: "error", description: "Choose an owner for the book" });
      return;
    }

    try {
      setLoading(true);
      onSubmit(await createAdminBook(values));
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
        idPrefix="admin-add-book"
        values={values}
        users={users}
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
