import { useEffect, useState } from "react";
import axios from "axios";

import { toast } from "@/components/ui/toast";
import { getCatalogBooks } from "@/lib/api/books";
import { useAuthStore } from "@/lib/store/auth.store";
import type { CatalogBook, SortValue } from "@/types/types";

interface CatalogQuery {
  search: string;
  sort: SortValue;
  page: number;
  limit: number;
}

export function useCatalogBooks({ search, sort, page, limit }: CatalogQuery) {
  const userId = useAuthStore((state) => state.user?.id);

  const [books, setBooks] = useState<CatalogBook[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchBooks = async () => {
      try {
        setLoading(true);

        const data = await getCatalogBooks(
          { search, sort, page, limit },
          controller.signal,
        );

        setBooks(data.books);
        setTotalPages(data.totalPages);
      } catch (error) {
        if (axios.isCancel(error)) return;
        console.error("Failed to fetch books:", error);
        toast.add({ type: "error", description: "Failed to load books" });
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchBooks();
    return () => controller.abort();
  }, [search, sort, page, limit, userId]);

  return { books, totalPages, loading };
}
