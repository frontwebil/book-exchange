import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { UserBookInput } from "@/types/types";

interface BookFormFieldsProps {
  idPrefix: string;
  values: UserBookInput;
  disabled: boolean;
  onChange: (values: UserBookInput) => void;
}

export function BookFormFields({
  idPrefix,
  values,
  disabled,
  onChange,
}: BookFormFieldsProps) {
  const setField = (field: keyof UserBookInput, value: string) =>
    onChange({ ...values, [field]: value });

  return (
    <FieldGroup>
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
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-photo`}>Cover URL</FieldLabel>
        <Input
          id={`${idPrefix}-photo`}
          type="url"
          placeholder="https://..."
          required
          disabled={disabled}
          value={values.photo}
          onChange={(e) => setField("photo", e.target.value)}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-description`}>
          Description (optional)
        </FieldLabel>
        <Textarea
          id={`${idPrefix}-description`}
          placeholder="Condition, edition, anything worth knowing"
          rows={3}
          className="max-h-40"
          disabled={disabled}
          value={values.description ?? ""}
          onChange={(e) => setField("description", e.target.value)}
        />
      </Field>
    </FieldGroup>
  );
}
