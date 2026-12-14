import { useState } from "react";
import { Plus, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useAdminUsers } from "@/hooks/use-admin-users";
import { useAuthStore } from "@/lib/store/auth.store";
import type { AdminUser } from "@/types/types";

import { AdminEmpty, AdminLoading } from "@/components/admin/admin-states";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { matchesSearch } from "@/components/admin/matches-search";
import { AddUserDialog } from "./add-user-dialog";
import { DeleteUserDialog } from "./delete-user-dialog";
import { EditUserDialog } from "./edit-user-dialog";
import { UsersTable } from "./users-table";

export function UsersTab() {
  const currentUser = useAuthStore((state) => state.user);
  const updateCurrentUser = useAuthStore((state) => state.updateUser);
  const { users, setUsers, loading } = useAdminUsers();

  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [deletingUser, setDeletingUser] = useState<AdminUser | null>(null);

  const visibleUsers = users.filter((user) =>
    matchesSearch(search, user.fullName, user.email),
  );

  const summary = loading
    ? "Loading users..."
    : `${visibleUsers.length} of ${users.length} users`;

  const handleAdd = (user: AdminUser) => {
    setUsers((prev) => [user, ...prev]);
    toast.add({ type: "success", description: "User added" });
    setAddOpen(false);
  };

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
      >
        <Button onClick={() => setAddOpen(true)}>
          <Plus data-icon="inline-start" />
          Add user
        </Button>
      </AdminToolbar>

      <UsersList
        loading={loading}
        searching={search.trim() !== ""}
        users={visibleUsers}
        currentUserId={currentUser?.id}
        onEdit={openEdit}
        onDelete={setDeletingUser}
      />

      <AddUserDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onSubmit={handleAdd}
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
            : 'Use "Add user" to create the first one.'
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
