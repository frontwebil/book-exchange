import { useState } from "react";
import { Users } from "lucide-react";

import { toast } from "@/components/ui/toast";
import { useAdminUsers } from "@/hooks/use-admin-users";
import { useAuthStore } from "@/lib/store/auth.store";
import type { AdminUser } from "@/types/types";

import { AdminEmpty, AdminLoading } from "@/components/admin/admin-states";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { matchesSearch } from "@/components/admin/matches-search";
import { DeleteUserDialog } from "./delete-user-dialog";
import { EditUserDialog } from "./edit-user-dialog";
import { UsersTable } from "./users-table";

export function UsersTab() {
  const currentUser = useAuthStore((state) => state.user);
  const updateCurrentUser = useAuthStore((state) => state.updateUser);
  const { users, setUsers, loading } = useAdminUsers();

  const [search, setSearch] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [deletingUser, setDeletingUser] = useState<AdminUser | null>(null);

  const visibleUsers = users.filter((user) =>
    matchesSearch(search, user.fullName, user.email),
  );

  const summary = loading
    ? "Loading users..."
    : `${visibleUsers.length} of ${users.length} users`;

  const openEdit = (user: AdminUser) => {
    setEditingUser(user);
    setEditOpen(true);
  };

  const handleEdit = (updated: AdminUser) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === updated.id ? updated : user)),
    );

    if (updated.id === currentUser?.id) {
      updateCurrentUser({
        id: updated.id,
        fullName: updated.fullName,
        email: updated.email,
        role: updated.role,
      });
    }

    toast.add({ type: "success", description: "User updated" });
    setEditOpen(false);
  };

  const handleDelete = (id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
    toast.add({ type: "success", description: "User deleted" });
    setDeletingUser(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <AdminToolbar
        search={search}
        onSearchChange={setSearch}
        placeholder="Search by name or email"
        summary={summary}
      />

      <UsersList
        loading={loading}
        searching={search.trim() !== ""}
        users={visibleUsers}
        currentUserId={currentUser?.id}
        onEdit={openEdit}
        onDelete={setDeletingUser}
      />

      <EditUserDialog
        user={editingUser}
        isCurrentUser={editingUser?.id === currentUser?.id}
        open={editOpen}
        onOpenChange={setEditOpen}
        onSubmit={handleEdit}
      />

      <DeleteUserDialog
        user={deletingUser}
        onClose={() => setDeletingUser(null)}
        onDeleted={handleDelete}
      />
    </div>
  );
}

interface UsersListProps {
  loading: boolean;
  searching: boolean;
  users: AdminUser[];
  currentUserId: string | undefined;
  onEdit: (user: AdminUser) => void;
  onDelete: (user: AdminUser) => void;
}

function UsersList({
  loading,
  searching,
  users,
  currentUserId,
  onEdit,
  onDelete,
}: UsersListProps) {
  if (loading) return <AdminLoading />;

  if (users.length === 0) {
    return (
      <AdminEmpty
        icon={Users}
        title={searching ? "No users found" : "No users yet"}
        description={
          searching
            ? "Try a different name or email."
            : "Registered users will appear here."
        }
      />
    );
  }

  return (
    <UsersTable
      users={users}
      currentUserId={currentUserId}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
