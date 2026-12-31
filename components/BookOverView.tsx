import React from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import BookCover from "./BookCover";

const BookOverView = ({
  title,
  author,
  genre,
  rating,
  total_copies,
  available_copies,
  description,
  color,
  cover,
}: Book) => {
  return (
    <section className="book-overview">
      <div className="flex flex-1 flex-col gap-6">
        <div className="space-y-3">
          <span className="inline-flex items-center rounded-full border border-light-100/15 bg-dark-300/80 px-3 py-1 text-xs font-medium tracking-wide text-light-100">
            Featured in Indexly
          </span>
          <h1>{title}</h1>
        </div>

        <div className="book-info">
          <p className="font-medium text-light-700">
            By <span className="font-semibold text-light-300">{author}</span>
          </p>
          <span className="hidden text-light-100/20 sm:inline">•</span>
          <p className="font-medium text-light-700">
            Category{" "}
            <span className="font-semibold text-light-100">{genre}</span>
          </p>

          <div className="flex items-center gap-1.5 rounded-full border border-light-100/10 bg-dark-300/70 px-3 py-1 text-sm">
            <Image
              src="/icons/star.svg"
              alt="rating star"
              width={18}
              height={18}
              className="object-contain"
            />
            <span className="font-semibold text-light-300">{rating}</span>
            <span className="text-light-700">/5</span>
          </div>
        </div>

        <div className="book-copies">
          <div className="rounded-xl border border-light-100/10 bg-dark-300/60 px-4 py-2.5">
            <p>
              Total copies <span>{total_copies}</span>
            </p>
          </div>
          <div className="rounded-xl border border-light-100/10 bg-dark-300/60 px-4 py-2.5">
            <p>
              Available <span>{available_copies}</span>
            </p>
          </div>
        </div>

        <p className="book-description">{description}</p>

        <div className="pt-2">
          <Button type="button" className="book-overview_btn">
            <Image
              src="/icons/book.svg"
              alt=""
              width={20}
              height={20}
              className="brightness-0"
            />
            <span>Borrow Book</span>
          </Button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-4">
        <div
          className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl opacity-25"
          style={{ backgroundColor: color || "#2563eb" }}
        />

        <div className="relative">
          <BookCover
            variant="wide"
            className="relative z-10"
            coverColor={color}
            coverImage={cover}
          />

          <div className="pointer-events-none absolute top-8 left-16 z-0 hidden rotate-12 opacity-35 sm:block">
            <BookCover
              variant="wide"
              coverColor={color}
              coverImage={cover}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookOverView;
