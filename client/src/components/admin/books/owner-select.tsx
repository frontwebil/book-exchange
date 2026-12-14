import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AdminUser } from "@/types/types";

interface OwnerSelectProps {
  id: string;
  users: AdminUser[];
  value: string;
  onChange: (ownerId: string) => void;
  disabled: boolean;
}

export function OwnerSelect({
  id,
  users,
  value,
  onChange,
  disabled,
}: OwnerSelectProps) {
  const options = users.map((user) => ({
    label: `${user.fullName} · ${user.email}`,
    value: user.id,
  }));

  return (
    <Select
      items={options}
      value={value || null}
      onValueChange={(ownerId) => onChange(ownerId ?? "")}
      disabled={disabled}
    >
      <SelectTrigger id={id} className="w-full">
        <SelectValue placeholder="Choose an owner" />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
