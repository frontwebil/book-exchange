import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { updateAdminUser } from "@/lib/api/admin";
import { getErrorMessage } from "@/lib/get-error-message";
import type { AdminUser, Role } from "@/types/types";

import { FormDialogFooter } from "@/components/form-dialog-footer/form-dialog-footer";
import { RoleSelect } from "./role-select";

interface EditUserDialogProps {
  user: AdminUser | null;
  isCurrentUser: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (user: AdminUser) => void;
}

export function EditUserDialog({
  user,
  isCurrentUser,
  open,
  onOpenChange,
  onSubmit,
}: EditUserDialogProps) {
  const [loading, setLoading] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (loading) return;
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={!loading}>
        <DialogHeader>
          <DialogTitle>Edit user</DialogTitle>
          <DialogDescription>Update the account details.</DialogDescription>
        </DialogHeader>
        {user && (
          <EditUserForm
            key={user.id}
            user={user}
            isCurrentUser={isCurrentUser}
            loading={loading}
            setLoading={setLoading}
            onSubmit={onSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

interface EditUserFormProps {
  user: AdminUser;
  isCurrentUser: boolean;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  onSubmit: (user: AdminUser) => void;
}

function EditUserForm({
  user,
  isCurrentUser,
  loading,
  setLoading,
  onSubmit,
}: EditUserFormProps) {
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [role, setRole] = useState<Role>(user.role);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);
      onSubmit(await updateAdminUser(user.id, { fullName, email, role }));
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, "Failed to update user"),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="edit-user-name">Full name</FieldLabel>
          <Input
            id="edit-user-name"
            required
            maxLength={100}
            disabled={loading}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="edit-user-email">Email</FieldLabel>
          <Input
            id="edit-user-email"
            type="email"
            required
            disabled={loading}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="edit-user-role">Role</FieldLabel>
          <RoleSelect
            id="edit-user-role"
            value={role}
            onChange={setRole}
            disabled={loading || isCurrentUser}
          />
          {isCurrentUser && (
            <FieldDescription>You can't change your own role.</FieldDescription>
          )}
        </Field>
      </FieldGroup>

      <FormDialogFooter
        loading={loading}
        submitLabel="Save changes"
        loadingLabel="Saving..."
      />
    </form>
  );
}
