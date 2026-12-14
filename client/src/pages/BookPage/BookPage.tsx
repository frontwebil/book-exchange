import { Link, useParams } from "react-router";
import { ArrowLeft, BookOpen } from "lucide-react";
import { cn } from "cn";

import { BookCover } from "@/components/book/book-cover";
import { OwnerCard } from "@/components/book/owner-card";
import { buttonVariants } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useBook } from "@/hooks/use-book";
import { useAuthStore } from "@/lib/store/auth.store";

export default function BookPage() {
  const { id } = useParams();
  const userId = useAuthStore((state) => state.user?.id);
  const { book, loading, notFound } = useBook(id);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Spinner className="size-10 text-muted-foreground" />
      </div>
    );
  }

  if (!book) {
    return (
      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center animate-in fade-in duration-300">
        <BookOpen className="size-10 text-muted-foreground" />
        <p className="text-lg font-medium">
          {notFound ? "Book not found" : "Something went wrong"}
        </p>
        <BackToCatalogLink variant="outline" />
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <BackToCatalogLink variant="ghost" />

      <div className="grid grid-cols-[280px_1fr] gap-10">
        <BookCover
          photo={book.photo}
          title={book.name}
          className="rounded-xl shadow-sm"
        />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight">{book.name}</h1>
            <p className="text-lg text-muted-foreground">{book.author}</p>
          </div>

          {book.description && (
            <p className="leading-relaxed whitespace-pre-line">
              {book.description}
            </p>
          )}

          <OwnerCard book={book} isOwnBook={book.owner.id === userId} />
        </div>
      </div>
    </section>
  );
}

function BackToCatalogLink({ variant }: { variant: "ghost" | "outline" }) {
  return (
    <Link to="/" className={cn(buttonVariants({ variant }), "w-fit")}>
      <ArrowLeft data-icon="inline-start" />
      Back to catalog
    </Link>
  );
}
