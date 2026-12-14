import { Outlet } from "react-router";

import { Header } from "@/components/header/header";
import { Toaster } from "@/components/ui/toast";

export default function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <Toaster />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
}
