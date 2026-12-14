import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Role } from "@/types/types";

const roleOptions = [
  { label: "User", value: "USER" },
  { label: "Admin", value: "ADMIN" },
];

interface RoleSelectProps {
  id: string;
  value: Role;
  onChange: (role: Role) => void;
  disabled: boolean;
}

export function RoleSelect({ id, value, onChange, disabled }: RoleSelectProps) {
  return (
    <Select
      items={roleOptions}
      value={value}
      onValueChange={(role) => onChange(role as Role)}
      disabled={disabled}
    >
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {roleOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
