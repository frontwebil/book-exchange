import { useState } from "react";

import { PasswordInput } from "@/components/auth/password-input";
import { FormDialogFooter } from "@/components/common/form-dialog-footer";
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
import { createAdminUser } from "@/lib/api/admin";
import { getErrorMessage } from "@/lib/get-error-message";
import type { AdminUser, NewAdminUserInput } from "@/types/types";

import { RoleSelect } from "./role-select";

const emptyUser: NewAdminUserInput = {
  fullName: "",
  email: "",
  password: "",
  role: "USER",
};

interface AddUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (user: AdminUser) => void;
}

export function AddUserDialog({
  open,
  onOpenChange,
  onSubmit,
}: AddUserDialogProps) {
  const [loading, setLoading] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (loading) return;
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={!loading}>
        <DialogHeader>
          <DialogTitle>Add a user</DialogTitle>
          <DialogDescription>
            Create an account. Share the password with the user yourself.
          </DialogDescription>
        </DialogHeader>
        <AddUserForm
          loading={loading}
          setLoading={setLoading}
          onSubmit={onSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}

interface AddUserFormProps {
  loading: boolean;
  setLoading: (loading: boolean) => void;
  onSubmit: (user: AdminUser) => void;
}

function AddUserForm({ loading, setLoading, onSubmit }: AddUserFormProps) {
  const [values, setValues] = useState<NewAdminUserInput>(emptyUser);

  const setField = <Key extends keyof NewAdminUserInput>(
    field: Key,
    value: NewAdminUserInput[Key],
  ) => setValues((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);
      onSubmit(await createAdminUser(values));
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, "Failed to create user"),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="add-user-name">Full name</FieldLabel>
          <Input
            id="add-user-name"
            placeholder="John Doe"
            required
            maxLength={100}
            disabled={loading}
            value={values.fullName}
            onChange={(e) => setField("fullName", e.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="add-user-email">Email</FieldLabel>
          <Input
            id="add-user-email"
            type="email"
            placeholder="m@example.com"
            required
            disabled={loading}
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="add-user-password">Password</FieldLabel>
          <PasswordInput
            id="add-user-password"
            required
            minLength={8}
            autoComplete="new-password"
            disabled={loading}
            value={values.password}
            onChange={(e) => setField("password", e.target.value)}
          />
          <FieldDescription>Must be at least 8 characters long.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="add-user-role">Role</FieldLabel>
          <RoleSelect
            id="add-user-role"
            value={values.role}
            onChange={(role) => setField("role", role)}
            disabled={loading}
          />
        </Field>
      </FieldGroup>

      <FormDialogFooter
        loading={loading}
        submitLabel="Add user"
        loadingLabel="Adding..."
      />
    </form>
  );
}
