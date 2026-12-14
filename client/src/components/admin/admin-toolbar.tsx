import type { ReactNode } from "react";
import { SearchIcon } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

interface AdminToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  placeholder: string;
  summary: string;
  children?: ReactNode;
}

export function AdminToolbar({
  search,
  onSearchChange,
  placeholder,
  summary,
  children,
}: AdminToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <InputGroup className="w-80">
          <InputGroupInput
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <p className="text-sm text-muted-foreground">{summary}</p>
      </div>

      {children}
    </div>
  );
}
