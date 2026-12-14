import type { LucideIcon } from "lucide-react";

import { Spinner } from "@/components/ui/spinner";

export function AdminLoading() {
  return (
    <div className="flex min-h-80 items-center justify-center">
      <Spinner className="size-10 text-muted-foreground" />
    </div>
  );
}

interface AdminEmptyProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function AdminEmpty({ icon: Icon, title, description }: AdminEmptyProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed py-16 text-center">
      <Icon className="size-10 text-muted-foreground" />
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
