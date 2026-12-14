import { SearchIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import type { SortValue } from "@/types/types";

const sortOptions = [
  { label: "Default", value: null },
  { label: "Name (A-Z)", value: "name-asc" },
  { label: "Name (Z-A)", value: "name-desc" },
];

interface CatalogToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: SortValue;
  onSortChange: (value: SortValue) => void;
}

export function CatalogToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
}: CatalogToolbarProps) {
  return (
    <div className="flex justify-between pt-2">
      <InputGroup className="max-w-sm">
        <InputGroupInput
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title or author"
          aria-label="Search by title or author"
        />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>

      <Select
        items={sortOptions}
        value={sort}
        onValueChange={(value) => onSortChange(value as SortValue)}
      >
        <SelectTrigger className="w-full max-w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Type of sort</SelectLabel>
            {sortOptions.map((item) => (
              <SelectItem key={item.label} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
