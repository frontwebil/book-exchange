import { api } from "@/lib/axios";
import type { UserBook, UserBookInput } from "@/types/types";

export const getMyBooks = async () => {
  const { data } = await api.get<{ books: UserBook[] }>("/books/my");
  return data.books;
};

export const createMyBook = async (values: UserBookInput) => {
  const { data } = await api.post<{ book: UserBook }>("/books", values);
  return data.book;
};

export const updateMyBook = async (id: string, values: UserBookInput) => {
  const { data } = await api.patch<{ book: UserBook }>(`/books/${id}`, values);
  return data.book;
};

export const deleteMyBook = async (id: string) => {
  await api.delete(`/books/${id}`);
};
