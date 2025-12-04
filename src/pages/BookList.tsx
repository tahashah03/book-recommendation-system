import type { FC } from "react";
import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import Search from "../components/Search.tsx";
import BookTable, { type BookTableRef } from "../components/BookTable.tsx";
import { fetchBooks } from "../services/bookService.ts";
import "../styles/BookList.scss";

const BookList: FC = () => {
  const bookTableRef = useRef<BookTableRef>(null);

  const {
    data: books = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["books"],
    queryFn: () => fetchBooks(),
    staleTime: 5 * 60 * 1000,
  });

  const handleSearch = (searchValue: string) => {
    bookTableRef.current?.setQuickFilter(searchValue);
  };

  if (isLoading) {
    return (
      <div className="book-list">
        <h1>Book Collection</h1>
        <div className="book-list__loading">Loading books...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="book-list">
        <h1>Book Collection</h1>
        <div className="book-list__error">
          Error loading books: {error instanceof Error ? error.message : "Unknown error"}
        </div>
      </div>
    );
  }

  return (
    <div className="book-list">
      <h1>Book Collection</h1>

      <Search onSearch={handleSearch} />

      <div className="book-list__tip">💡 Tip: Double-click any row to view book details</div>

      <BookTable books={books} ref={bookTableRef} />
    </div>
  );
};

export default BookList;
