import { useState } from "react";
import axios from "axios";
import { Send } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { api } from "@/lib/axios";
import type { BookDetails } from "@/types/types";

const sendExchangeRequest = (bookId: string) =>
  api.post("/user/send-request", { bookId });

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error) && error.response?.data?.message) {
    return error.response.data.message;
  }
  return "Failed to send request";
};

interface RequestExchangeDialogProps {
  book: BookDetails;
  onSent: () => void;
}

export function RequestExchangeDialog({
  book,
  onSent,
}: RequestExchangeDialogProps) {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (sending) return;
    setOpen(nextOpen);
  };

  const handleSend = async () => {
    setSending(true);

    const sent = await toast
      .promise(sendExchangeRequest(book.id), {
        loading: { description: "Sending your request..." },
        success: {
          description: `Request sent! ${book.owner.fullName} will get an email.`,
        },
        error: (error) => ({ description: getErrorMessage(error) }),
      })
      .then(
        () => true,
        () => false,
      );

    setSending(false);
    setOpen(false);

    if (sent) onSent();
  };

  return (
    <>
      <Button
        className="w-fit transition-transform active:scale-95"
        onClick={() => setOpen(true)}
      >
        <Send data-icon="inline-start" />
        Request an exchange
      </Button>

      <AlertDialog open={open} onOpenChange={handleOpenChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Request an exchange?</AlertDialogTitle>
            <AlertDialogDescription>
              {book.owner.fullName} will receive an email with your name, your
              email and the list of your books. Then you agree on the exchange
              together.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={sending}>Cancel</AlertDialogCancel>
            <AlertDialogAction disabled={sending} onClick={handleSend}>
              {sending ? (
                <>
                  <Spinner />
                  Sending...
                </>
              ) : (
                "Send request"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
