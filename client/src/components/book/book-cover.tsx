import { cn } from "cn";
import { BookOpen } from "lucide-react";

interface BookCoverProps {
  photo: string;
  title: string;
  className?: string | undefined;
}

export function BookCover({ photo, title, className }: BookCoverProps) {
  if (!photo) {
    return (
      <div
        className={cn(
          "flex aspect-3/4 w-full items-center justify-center bg-muted text-muted-foreground",
          className,
        )}
      >
        <BookOpen className="size-10" />
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt={title}
      className={cn("aspect-3/4 w-full object-cover", className)}
    />
  );
}
