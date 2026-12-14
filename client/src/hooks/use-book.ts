import { useEffect, useState } from "react";
import axios from "axios";

import { toast } from "@/components/ui/toast";
import { api } from "@/lib/axios";
import { useAuthStore } from "@/lib/store/auth.store";
import type { BookDetails } from "@/types/types";

export function useBook(id: string | undefined) {
  const userId = useAuthStore((state) => state.user?.id);

  const [book, setBook] = useState<BookDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    const fetchBook = async () => {
      try {
        setLoading(true);
        setNotFound(false);

        const { data } = await api.get<{ book: BookDetails }>(`/books/${id}`, {
          signal: controller.signal,
        });

        setBook(data.book);
      } catch (error) {
        if (axios.isCancel(error)) return;

        setBook(null);

        if (axios.isAxiosError(error) && error.response?.status === 404) {
          setNotFound(true);
          return;
        }

        console.error("Failed to fetch book:", error);
        toast.add({ type: "error", description: "Failed to load book" });
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchBook();
    return () => controller.abort();
  }, [id, userId]);

  return { book, loading, notFound };
}
