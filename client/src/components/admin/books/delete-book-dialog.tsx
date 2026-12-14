import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { deleteAdminBook } from "@/lib/api/admin";
import { getErrorMessage } from "@/lib/get-error-message";
import type { AdminBook } from "@/types/types";

interface AdminDeleteBookDialogProps {
  book: AdminBook | null;
  onClose: () => void;
  onDeleted: (id: string) => void;
}

export function AdminDeleteBookDialog({
  book,
  onClose,
  onDeleted,
}: AdminDeleteBookDialogProps) {
  const [deleting, setDeleting] = useState(false);

  const handleOpenChange = (open: boolean) => {
    if (deleting) return;
    if (!open) onClose();
  };

  const handleDelete = async () => {
    if (!book || deleting) return;

    try {
      setDeleting(true);
      await deleteAdminBook(book.id);
      onDeleted(book.id);
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, "Failed to delete book"),
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AlertDialog open={book !== null} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this book?</AlertDialogTitle>
          <AlertDialogDescription>
            «{book?.name}» owned by {book?.owner.fullName} will be permanently
            deleted. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={deleting}
            onClick={handleDelete}
          >
            {deleting ? (
              <>
                <Spinner />
                Deleting...
              </>
            ) : (
              "Delete book"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
