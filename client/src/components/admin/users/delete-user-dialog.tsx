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
import { deleteAdminUser } from "@/lib/api/admin";
import { getErrorMessage } from "@/lib/get-error-message";
import type { AdminUser } from "@/types/types";

interface DeleteUserDialogProps {
  user: AdminUser | null;
  onClose: () => void;
  onDeleted: (id: string) => void;
}

export function DeleteUserDialog({
  user,
  onClose,
  onDeleted,
}: DeleteUserDialogProps) {
  const [deleting, setDeleting] = useState(false);

  const handleOpenChange = (open: boolean) => {
    if (deleting) return;
    if (!open) onClose();
  };

  const handleDelete = async () => {
    if (!user || deleting) return;

    try {
      setDeleting(true);
      await deleteAdminUser(user.id);
      onDeleted(user.id);
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, "Failed to delete user"),
      });
    } finally {
      setDeleting(false);
    }
  };

  const booksText =
    user?.booksCount === 1 ? "1 book" : `${user?.booksCount ?? 0} books`;

  return (
    <AlertDialog open={user !== null} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this user?</AlertDialogTitle>
          <AlertDialogDescription>
            {user?.fullName} ({user?.email}) and all of their books ({booksText})
            will be permanently deleted. This cannot be undone.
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
              "Delete user"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
