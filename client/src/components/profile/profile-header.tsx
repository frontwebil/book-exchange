import { Badge } from "@/components/ui/badge";
import type { User } from "@/types/types";

import { EditableName } from "./editable-name";

const getInitials = (fullName: string) =>
  fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function ProfileHeader({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">
        {getInitials(user.fullName)}
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <EditableName fullName={user.fullName} />
          {user.role === "ADMIN" && <Badge variant="secondary">Admin</Badge>}
        </div>
        <p className="text-muted-foreground">{user.email}</p>
      </div>
    </div>
  );
}
