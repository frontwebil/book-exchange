import { BookOpen } from "lucide-react";

interface BookThumbProps {
  photo: string;
  title: string;
}

export function BookThumb({ photo, title }: BookThumbProps) {
  if (!photo) {
    return (
      <div className="flex h-14 w-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
        <BookOpen className="size-4" />
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt={title}
      className="h-14 w-10 shrink-0 rounded-md object-cover"
    />
  );
}
