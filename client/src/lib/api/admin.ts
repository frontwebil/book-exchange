import { api } from "@/lib/axios";
import type {
  AdminBook,
  AdminBookInput,
  AdminUser,
  AdminUserInput,
  NewAdminUserInput,
} from "@/types/types";

export const getAdminUsers = async () => {
  const { data } = await api.get<{ users: AdminUser[] }>("/admin/users");
  return data.users;
};

export const createAdminUser = async (values: NewAdminUserInput) => {
  const { data } = await api.post<{ user: AdminUser }>("/admin/users", values);
  return data.user;
};

export const updateAdminUser = async (id: string, values: AdminUserInput) => {
  const { data } = await api.patch<{ user: AdminUser }>(
    `/admin/users/${id}`,
    values,
  );
  return data.user;
};

export const deleteAdminUser = async (id: string) => {
  await api.delete(`/admin/users/${id}`);
};

export const getAdminBooks = async () => {
  const { data } = await api.get<{ books: AdminBook[] }>("/admin/books");
  return data.books;
};

export const createAdminBook = async (values: AdminBookInput) => {
  const { data } = await api.post<{ book: AdminBook }>("/admin/books", values);
  return data.book;
};

export const updateAdminBook = async (id: string, values: AdminBookInput) => {
  const { data } = await api.patch<{ book: AdminBook }>(
    `/admin/books/${id}`,
    values,
  );
  return data.book;
};

export const deleteAdminBook = async (id: string) => {
  await api.delete(`/admin/books/${id}`);
};
