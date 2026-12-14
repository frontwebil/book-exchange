import { useEffect, useState } from "react";
import axios from "axios";
import { BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { api } from "@/lib/axios";
import { useAuthStore } from "@/lib/store/auth.store";
import type { BooksPage, CatalogBook, SortValue } from "@/types/types";

import { BookCard } from "./book-card/book-card";
import { CatalogToolbar } from "./catalog-toolbar/catalog-toolbar";
import { useDebounce } from "@/hooks/use-debounce";

const LIMIT = 12;

export function Catalog() {
  const userId = useAuthStore((state) => state.user?.id);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortValue>(null);
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search);

  const [books, setBooks] = useState<CatalogBook[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchBooks = async () => {
      try {
        setLoading(true);

        const { data } = await api.get<BooksPage>("/books/all", {
          params: {
            search: debouncedSearch || undefined,
            sort: sort ?? undefined,
            page,
            limit: LIMIT,
          },
          signal: controller.signal,
        });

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
  }, [debouncedSearch, sort, page, userId]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleSortChange = (value: SortValue) => {
    setSort(value);
    setPage(1);
  };

  const goToPage = (next: number) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="max-w-full">
      <h2 className="mb-6 text-2xl font-bold">Books</h2>
      <CatalogToolbar
        search={search}
        onSearchChange={handleSearchChange}
        sort={sort}
        onSortChange={handleSortChange}
      />

      {loading ? (
        <div className="flex min-h-80 items-center justify-center">
          <Spinner className="size-10 text-muted-foreground" />
        </div>
      ) : books.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-3 rounded-xl border border-dashed py-16 text-center">
          <BookOpen className="size-10 text-muted-foreground" />
          <p className="text-muted-foreground">
            {debouncedSearch
              ? `No books found for "${debouncedSearch}"`
              : "No books to exchange yet"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-6 pt-10">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 pt-10">
          <Button
            variant="outline"
            disabled={page <= 1 || loading}
            onClick={() => goToPage(page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page >= totalPages || loading}
            onClick={() => goToPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </section>
  );
}
