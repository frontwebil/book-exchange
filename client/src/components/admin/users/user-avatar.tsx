const getInitials = (fullName: string) =>
  fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function UserAvatar({ fullName }: { fullName: string }) {
  return (
    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
      {getInitials(fullName)}
    </div>
  );
}
