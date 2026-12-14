import { LoginForm } from "@/components/login-form/login-form";
import { useAuthStore } from "@/lib/store/auth.store";
import { Navigate } from "react-router";

export default function LoginPage() {
  const user = useAuthStore((state) => state.user);

  if (user) return <Navigate to="/me" replace />;
  return (
    <div className="flex flex-1 items-center justify-center p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  );
}
