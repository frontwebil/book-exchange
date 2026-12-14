import { useEffect, useState } from "react";

import { toast } from "@/components/ui/toast";
import { getAdminBooks } from "@/lib/api/admin";
import type { AdminBook } from "@/types/types";

export function useAdminBooks() {
  const [books, setBooks] = useState<AdminBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setBooks(await getAdminBooks());
      } catch (error) {
        console.error("Failed to fetch books:", error);
        toast.add({ type: "error", description: "Failed to load books" });
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return { books, setBooks, loading };
}
