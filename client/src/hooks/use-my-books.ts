import { useEffect, useState } from "react";

import { toast } from "@/components/ui/toast";
import { getMyBooks } from "@/lib/api/my-books";
import type { UserBook } from "@/types/types";

export function useMyBooks() {
  const [books, setBooks] = useState<UserBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setBooks(await getMyBooks());
      } catch (error) {
        console.error("Failed to fetch books:", error);
        toast.add({ type: "error", description: "Failed to load your books" });
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return { books, setBooks, loading };
}
