import { useState } from "react";

import { useCatalogBooks } from "@/hooks/use-catalog-books";
import { useDebounce } from "@/hooks/use-debounce";
import type { SortValue } from "@/types/types";

import { CatalogPagination } from "./catalog-pagination";
import { CatalogResults } from "./catalog-results";
import { CatalogToolbar } from "./catalog-toolbar";

const PAGE_SIZE = 12;

export function Catalog() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortValue>(null);
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search);

  const { books, totalPages, loading } = useCatalogBooks({
    search: debouncedSearch,
    sort,
    page,
    limit: PAGE_SIZE,
  });

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleSortChange = (value: SortValue) => {
    setSort(value);
    setPage(1);
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold">Books</h2>
      <CatalogToolbar
        search={search}
        onSearchChange={handleSearchChange}
        sort={sort}
        onSortChange={handleSortChange}
      />
      <CatalogResults
        loading={loading}
        books={books}
        search={debouncedSearch}
      />
      <CatalogPagination
        page={page}
        totalPages={totalPages}
        disabled={loading}
        onPageChange={goToPage}
      />
    </section>
  );
}
