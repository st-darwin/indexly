import React from "react";
import BookCard from "@/components/BookCard";

interface Props {
  title: string;
  books: Book[];
  containerClassName?: string;
}

const BookList = ({ title, books, containerClassName }: Props) => {
  if (books.length === 0) return null;

  return (
    <section className={containerClassName}>
      <div className="flex items-baseline justify-between gap-4 border-b border-light-100/10 pb-3">
        <h2 className="font-bebas-neue text-3xl tracking-wide text-light-100 sm:text-4xl">
          {title}
        </h2>
        <span className="text-xs font-medium tracking-wider text-light-700 uppercase">
          {books.length} {books.length === 1 ? "title" : "titles"}
        </span>
      </div>

      <ul className="book-list">
        {books.map((book) => (
          <BookCard key={book.id ?? book.title} {...book} />
        ))}
      </ul>
    </section>
  );
};

export default BookList;
