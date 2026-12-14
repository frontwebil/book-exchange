import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { AdminBookInput, AdminUser } from "@/types/types";

import { OwnerSelect } from "./owner-select";

interface BookFormFieldsProps {
  idPrefix: string;
  values: AdminBookInput;
  users: AdminUser[];
  disabled: boolean;
  onChange: (values: AdminBookInput) => void;
}

export function BookFormFields({
  idPrefix,
  values,
  users,
  disabled,
  onChange,
}: BookFormFieldsProps) {
  const setField = (field: keyof AdminBookInput, value: string) =>
    onChange({ ...values, [field]: value });

  return (
    <FieldGroup>
      <div className="grid grid-cols-2 gap-4">
        <Field>
          <FieldLabel htmlFor={`${idPrefix}-name`}>Title</FieldLabel>
          <Input
            id={`${idPrefix}-name`}
            placeholder="The Little Prince"
            required
            disabled={disabled}
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${idPrefix}-author`}>Author</FieldLabel>
          <Input
            id={`${idPrefix}-author`}
            placeholder="Antoine de Saint-Exupéry"
            required
            disabled={disabled}
            value={values.author}
            onChange={(e) => setField("author", e.target.value)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field>
          <FieldLabel htmlFor={`${idPrefix}-owner`}>Owner</FieldLabel>
          <OwnerSelect
            id={`${idPrefix}-owner`}
            users={users}
            value={values.ownerId}
            onChange={(ownerId) => setField("ownerId", ownerId)}
            disabled={disabled}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${idPrefix}-photo`}>
            Cover URL (optional)
          </FieldLabel>
          <Input
            id={`${idPrefix}-photo`}
            type="url"
            placeholder="https://..."
            disabled={disabled}
            value={values.photo}
            onChange={(e) => setField("photo", e.target.value)}
          />
        </Field>
      </div>

      <Field>
        <FieldLabel htmlFor={`${idPrefix}-description`}>
          Description (optional)
        </FieldLabel>
        <Textarea
          id={`${idPrefix}-description`}
          placeholder="Condition, edition, anything worth knowing"
          rows={4}
          className="max-h-40"
          disabled={disabled}
          value={values.description ?? ""}
          onChange={(e) => setField("description", e.target.value)}
        />
      </Field>
    </FieldGroup>
  );
}
