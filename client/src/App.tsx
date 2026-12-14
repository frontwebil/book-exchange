import { Route, Routes } from "react-router";

import RootLayout from "@/layouts/RootLayout/RootLayout";
import HomePage from "@/pages/HomePage/HomePage";
import LoginPage from "@/pages/LoginPage/LoginPage";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";
import RegisterPage from "@/pages/RegisterPage/RegisterPage";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import { BookPage } from "./pages/BookPage/BookPage";
import AdminPage from "./pages/AdminPage/AdminPage";

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />

        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="me" element={<ProfilePage />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="/books/:id" element={<BookPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
