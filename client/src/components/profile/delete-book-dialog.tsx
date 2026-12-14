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
import { deleteMyBook } from "@/lib/api/my-books";
import { getErrorMessage } from "@/lib/get-error-message";
import type { UserBook } from "@/types/types";

interface DeleteBookDialogProps {
  book: UserBook | null;
  onClose: () => void;
  onDeleted: (id: string) => void;
}

export function DeleteBookDialog({
  book,
  onClose,
  onDeleted,
}: DeleteBookDialogProps) {
  const [deleting, setDeleting] = useState(false);

  const handleOpenChange = (open: boolean) => {
    if (deleting) return;
    if (!open) onClose();
  };

  const handleDelete = async () => {
    if (!book || deleting) return;

    try {
      setDeleting(true);
      await deleteMyBook(book.id);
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
            «{book?.name}» will be removed from your books. This cannot be
            undone.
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
              "Delete"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
