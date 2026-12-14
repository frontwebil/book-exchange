import { TableCell, TableRow } from "@/components/ui/table";
import type { AdminUser } from "@/types/types";

import { RowActions } from "@/components/admin/row-actions";
import { RoleBadge } from "./role-badge";
import { UserAvatar } from "./user-avatar";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

interface UserRowProps {
  user: AdminUser;
  isCurrentUser: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export function UserRow({ user, isCurrentUser, onEdit, onDelete }: UserRowProps) {
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <UserAvatar fullName={user.fullName} />
          <div className="flex flex-col">
            <span className="font-medium">
              {user.fullName}
              {isCurrentUser && (
                <span className="font-normal text-muted-foreground"> (you)</span>
              )}
            </span>
            <span className="text-xs text-muted-foreground">{user.email}</span>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <RoleBadge role={user.role} />
      </TableCell>
      <TableCell>{user.booksCount}</TableCell>
      <TableCell className="text-muted-foreground">
        {formatDate(user.createdAt)}
      </TableCell>
      <TableCell>
        <RowActions
          itemName={user.fullName}
          onEdit={onEdit}
          onDelete={onDelete}
          deleteDisabledReason={
            isCurrentUser ? "You can't delete your own account" : undefined
          }
        />
      </TableCell>
    </TableRow>
  );
}
