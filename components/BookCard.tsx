import React from "react";
import Link from "next/link";
import BookCover from "@/components/BookCover";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const BookCard = ({
  id,
  title,
  genre,
  cover,
  color,
  isLoanedBook = false,
}: Book) => (
  <li className={cn("group", isLoanedBook && "xs:w-56 w-full")}>
    <div
      className={cn(
        "flex flex-col rounded-2xl transition-all duration-300",
        isLoanedBook &&
          "gradient-vertical border border-light-100/10 p-4 hover:border-light-100/20",
      )}
    >
      <Link
        href={`/books/${id}`}
        className={cn(
          "flex flex-col",
          isLoanedBook ? "items-center" : "items-start",
        )}
      >
        <div className="transition-transform duration-300 group-hover:-translate-y-1.5">
          <BookCover coverColor={color} coverImage={cover} />
        </div>

        <div
          className={cn(
            "mt-4",
            isLoanedBook ? "w-full text-center" : "xs:max-w-44 max-w-32",
          )}
        >
          <p className="book-title group-hover:text-light-100 transition-colors">
            {title}
          </p>
          <p className="book-genre">{genre}</p>
        </div>
      </Link>

      {isLoanedBook && (
        <div className="mt-4 w-full border-t border-light-100/10 pt-3">
          <div className="book-loaned">
            <Image
              src="/icons/calendar.svg"
              alt="calendar"
              width={16}
              height={16}
              className="object-contain opacity-85"
            />
            <p className="text-xs font-medium text-light-100/90">
              11 days left to return
            </p>
          </div>

          <Button type="button" className="book-btn">
            Download receipt
          </Button>
        </div>
      )}
    </div>
  </li>
);

export default BookCard;
