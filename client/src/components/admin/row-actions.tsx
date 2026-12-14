import { Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

interface RowActionsProps {
  itemName: string;
  onEdit: () => void;
  onDelete: () => void;
  deleteDisabledReason?: string | undefined;
}

export function RowActions({
  itemName,
  onEdit,
  onDelete,
  deleteDisabledReason,
}: RowActionsProps) {
  return (
    <div className="flex justify-end gap-1">
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onEdit}
        aria-label={`Edit ${itemName}`}
      >
        <Pencil />
      </Button>
      <span title={deleteDisabledReason}>
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-destructive hover:text-destructive"
          onClick={onDelete}
          disabled={Boolean(deleteDisabledReason)}
          aria-label={`Delete ${itemName}`}
        >
          <Trash2 />
        </Button>
      </span>
    </div>
  );
}
