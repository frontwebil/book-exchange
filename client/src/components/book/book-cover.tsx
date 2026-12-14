import { BookOpen } from "lucide-react";

interface BookCoverProps {
  photo: string;
  title: string;
}

export function BookCover({ photo, title }: BookCoverProps) {
  if (!photo) {
    return (
      <div className="flex aspect-3/4 w-full items-center justify-center rounded-xl bg-muted text-muted-foreground">
        <BookOpen className="size-12" />
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt={title}
      className="aspect-3/4 w-full rounded-xl object-cover shadow-sm"
    />
  );
}
