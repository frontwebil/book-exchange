import { useState } from "react";
import { Check, Pen, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { updateProfile } from "@/lib/api/profile";
import { getErrorMessage } from "@/lib/get-error-message";
import { useAuthStore } from "@/lib/store/auth.store";

export function EditableName({ fullName }: { fullName: string }) {
  const [editing, setEditing] = useState(false);

  if (!editing) {
    return (
      <>
        <h1 className="text-2xl font-semibold tracking-tight">{fullName}</h1>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setEditing(true)}
          aria-label="Edit name"
        >
          <Pen />
        </Button>
      </>
    );
  }

  return <NameForm fullName={fullName} onDone={() => setEditing(false)} />;
}

interface NameFormProps {
  fullName: string;
  onDone: () => void;
}

function NameForm({ fullName, onDone }: NameFormProps) {
  const updateUser = useAuthStore((state) => state.updateUser);

  const [value, setValue] = useState(fullName);
  const [saving, setSaving] = useState(false);

  const cancel = () => {
    if (saving) return;
    onDone();
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (saving) return;

    if (value.trim() === fullName) {
      onDone();
      return;
    }

    try {
      setSaving(true);
      updateUser(await updateProfile({ fullName: value }));
      toast.add({ type: "success", description: "Name updated" });
      onDone();
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, "Failed to update name"),
      });
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-1">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") cancel();
        }}
        autoFocus
        required
        maxLength={100}
        disabled={saving}
        aria-label="Full name"
        className="w-64"
      />
      <Button
        type="submit"
        variant="ghost"
        size="icon-sm"
        disabled={saving}
        aria-label="Save name"
      >
        {saving ? <Spinner /> : <Check />}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled={saving}
        onClick={cancel}
        aria-label="Cancel"
      >
        <X />
      </Button>
    </form>
  );
}
