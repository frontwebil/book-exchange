import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";

interface FormDialogFooterProps {
  loading: boolean;
  submitLabel: string;
  loadingLabel: string;
}

export function FormDialogFooter({
  loading,
  submitLabel,
  loadingLabel,
}: FormDialogFooterProps) {
  return (
    <DialogFooter>
      <DialogClose
        disabled={loading}
        render={<Button variant="outline" type="button" />}
      >
        Cancel
      </DialogClose>
      <Button type="submit" disabled={loading}>
        {loading ? (
          <>
            <Spinner />
            {loadingLabel}
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </DialogFooter>
  );
}
