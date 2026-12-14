import { api } from "@/lib/axios";
import type { BookDetails, BooksPage, SortValue } from "@/types/types";

interface CatalogQuery {
  search: string;
  sort: SortValue;
  page: number;
  limit: number;
}

export const getCatalogBooks = async (
  { search, sort, page, limit }: CatalogQuery,
  signal: AbortSignal,
) => {
  const { data } = await api.get<BooksPage>("/books/all", {
    params: {
      search: search || undefined,
      sort: sort ?? undefined,
      page,
      limit,
    },
    signal,
  });
  return data;
};

export const getBook = async (id: string, signal: AbortSignal) => {
  const { data } = await api.get<{ book: BookDetails }>(`/books/${id}`, {
    signal,
  });
  return data.book;
};

export const sendExchangeRequest = async (bookId: string) => {
  await api.post("/user/send-request", { bookId });
};
