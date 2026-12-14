import { Navigate } from "react-router";

import { MyBooksTab } from "@/components/profile/my-books-tab";
import { ProfileHeader } from "@/components/profile/profile-header";
import { useAuthStore } from "@/lib/store/auth.store";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-16">
      <ProfileHeader user={user} />

      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold tracking-tight">My books</h2>
        <MyBooksTab />
      </div>
    </section>
  );
}
