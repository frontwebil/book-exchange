import { useState } from "react";
import { Link } from "react-router";
import { CheckCircle2, Mail, User } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { BookDetails } from "@/types/types";

import { RequestExchangeDialog } from "./request-exchange-dialog";

interface OwnerCardProps {
  book: BookDetails;
  isOwnBook: boolean;
}

export function OwnerCard({ book, isOwnBook }: OwnerCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <User className="size-4 text-muted-foreground" />
          <span className="font-medium">{book.owner.fullName}</span>
        </div>

        <OwnerActions book={book} isOwnBook={isOwnBook} />
      </CardContent>
    </Card>
  );
}

function OwnerActions({ book, isOwnBook }: OwnerCardProps) {
  const [requestSent, setRequestSent] = useState(false);

  if (isOwnBook) {
    return <p className="text-muted-foreground">This is your book.</p>;
  }

  if (!book.owner.email) {
    return (
      <p className="text-muted-foreground">
        <Link to="/login" className="underline underline-offset-4">
          Sign in
        </Link>{" "}
        to see the owner's contacts and request an exchange.
      </p>
    );
  }

  return (
    <>
      <a
        href={`mailto:${book.owner.email}`}
        className="flex w-fit items-center gap-2 underline-offset-4 hover:underline"
      >
        <Mail className="size-4 text-muted-foreground" />
        {book.owner.email}
      </a>

      {requestSent ? (
        <RequestSentNotice />
      ) : (
        <RequestExchangeDialog book={book} onSent={() => setRequestSent(true)} />
      )}
    </>
  );
}

function RequestSentNotice() {
  return (
    <div className="flex w-fit items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm animate-in fade-in zoom-in-95 duration-300">
      <CheckCircle2 className="size-4 text-green-600" />
      Request sent. The owner will contact you by email.
    </div>
  );
}
