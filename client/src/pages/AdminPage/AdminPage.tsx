import { Navigate } from "react-router";
import { BookOpen, Users } from "lucide-react";

import { BooksTab } from "@/components/admin/books/books-tab";
import { UsersTab } from "@/components/admin/users/users-tab";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/lib/store/auth.store";

export default function AdminPage() {
  const user = useAuthStore((state) => state.user);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "ADMIN") return <Navigate to="/" replace />;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-16">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Admin panel</h1>
        <p className="text-muted-foreground">
          Manage all users and books of Book Exchange.
        </p>
      </div>

      <Tabs defaultValue="users">
        <TabsList>
          <TabsTrigger value="users">
            <Users />
            Users
          </TabsTrigger>
          <TabsTrigger value="books">
            <BookOpen />
            Books
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="pt-4">
          <UsersTab />
        </TabsContent>
        <TabsContent value="books" className="pt-4">
          <BooksTab />
        </TabsContent>
      </Tabs>
    </section>
  );
}
