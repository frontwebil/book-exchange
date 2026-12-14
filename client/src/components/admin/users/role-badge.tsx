import { Badge } from "@/components/ui/badge";
import type { Role } from "@/types/types";

export function RoleBadge({ role }: { role: Role }) {
  if (role === "ADMIN") return <Badge>Admin</Badge>;
  return <Badge variant="outline">User</Badge>;
}
