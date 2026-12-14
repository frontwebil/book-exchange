import { cn } from "cn";
import { Link, useNavigate } from "react-router";

import { Button, buttonVariants } from "@/components/ui/button";
import { useAuthStore } from "@/lib/store/auth.store";

export function Header() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 font-semibold tracking-tight whitespace-nowrap"
        >
          <span>Book Exchange</span>
        </Link>

        <div className="flex items-center gap-2">
          {!user ? (
            <>
              <Link
                to="/login"
                className={cn(buttonVariants({ variant: "ghost" }))}
              >
                Sign In
              </Link>
              <Link to="/register" className={cn(buttonVariants())}>
                Sign Up
              </Link>
            </>
          ) : (
            <>
              {user.role === "ADMIN" && (
                <Link
                  to="/admin"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                  )}
                >
                  Admin panel
                </Link>
              )}
              <Link to={"/me"} className="text-sm text-muted-foreground">
                {user.fullName}
              </Link>
              <Button variant="ghost" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
