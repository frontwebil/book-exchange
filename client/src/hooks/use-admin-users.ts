import { useEffect, useState } from "react";

import { toast } from "@/components/ui/toast";
import { getAdminUsers } from "@/lib/api/admin";
import type { AdminUser } from "@/types/types";

export function useAdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setUsers(await getAdminUsers());
      } catch (error) {
        console.error("Failed to fetch users:", error);
        toast.add({ type: "error", description: "Failed to load users" });
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { users, setUsers, loading };
}
