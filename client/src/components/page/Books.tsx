import { ArrowLeftIcon, CaretCircleLeftIcon, CaretCircleRightIcon, DotsThreeVerticalIcon } from "@phosphor-icons/react";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_ROUTES } from "../../constats/API_ROUTES";

export interface Chapters {
  number: number;
  name: string;
  id: number;
  title: string;
  context: string;
  bookId: number;
}

export interface ChaptersByBooks {
  chapters: Chapters[];
  name: string;
  author: string;
  rating: number;
  id: number;
}

export interface ChaptersMap {
  data: ChaptersByBooks;
}

const getChapters = async (bookId: string): Promise<ChaptersByBooks> => {
  const res = await axios.get<ChaptersMap>(
    API_ROUTES.CHAPTERS.GET(bookId)
  );

  const bookData = res.data.data;

  if (!bookData) {
    throw new Error("No chapters found for this book");
  }

  return bookData;
};

export default function Books() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["book-chapters", id],
    queryFn: () => getChapters(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const chapters = data?.chapters ?? [];
  const book = data;

  const currentChapter = chapters[currentChapterIndex];

  useEffect(() => {
    setCurrentChapterIndex(0);
  }, [id]);

  const handleNext = () => {
    setCurrentChapterIndex((prev) =>
      Math.min(prev + 1, chapters.length - 1)
    );
  };

  const handlePrev = () => {
    setCurrentChapterIndex((prev) =>
      Math.max(prev - 1, 0)
    );
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-neutral-500">
          Loading chapters...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3">
        <p className="text-sm text-red-500">
          {error instanceof Error
            ? error.message
            : "Something went wrong"}
        </p>

        <button
          onClick={() => refetch()}
          className="primary rounded-xl px-4 py-2 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!book || chapters.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-neutral-500">
          No chapters available.
        </p>
      </div>
    );
  }

  const isFirstChapter = currentChapterIndex === 0;
  const isLastChapter =
    currentChapterIndex === chapters.length - 1;

  return (
    <div>
      {/* top */}
      <div className="relative flex h-77.5 items-start justify-between background px-7 pt-8">
        <button
          className="rounded-xl bg-white/50 p-2.5"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <ArrowLeftIcon size={20} />
        </button>

        <button
          className="rounded-xl bg-white/40 p-2.5"
          aria-label="More options"
        >
          <DotsThreeVerticalIcon size={20} />
        </button>

        {/*book img */}
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSTicaD_obL6i2tbfJzX7JZwRUYooAPiRcDnUWyyQs-Q&s"
          alt={book.name}
          className="absolute left-1/2 top-25 w-41.25 -translate-x-1/2 rounded-xl"
        />
      </div>

      {/* book detailss */}
      <div className="px-6 pb-5 pt-12 text-center">
        {/* Author */}
        <p className="text-xs text-neutral-400">
          {book.author}
        </p>

        {/* book name*/}
        <h2 className="mt-1 text-xl font-bold text-neutral-900">
          {book.name}
        </h2>

        {/* Ch nav */}
        <div className="mt-5 flex items-center justify-center gap-5">
          <button
            onClick={handlePrev}
            disabled={isFirstChapter}
            aria-label="Previous chapter"
            className="disabled:cursor-not-allowed disabled:opacity-30"
          >
            <CaretCircleLeftIcon
              size={22}
              className="text-neutral-500"
            />
          </button>

          <span className="text-sm font-medium">
            Chapter {currentChapter.number}
          </span>

          <button
            onClick={handleNext}
            disabled={isLastChapter}
            aria-label="Next chapter"
            className="disabled:cursor-not-allowed disabled:opacity-30"
          >
            <CaretCircleRightIcon
              size={22}
              className="text-neutral-500"
            />
          </button>
        </div>

        {/* ch name */}
        <h3 className="mt-5 text-left text-lg font-semibold text-neutral-900">
          {currentChapter.title}
        </h3>

        {/* ch text */}
        <div className="mt-3 text-left text-[13px] leading-[1.8] text-neutral-500">
          <p className="whitespace-pre-line">
            {currentChapter.context}
          </p>
        </div>

        {/* btn nav */}
        <div className="mt-5 flex items-center justify-between gap-5">
          <button
            onClick={handlePrev}
            disabled={isFirstChapter}
            className="shrink-0 rounded-xl primary px-4 py-2 font-bold text-white transition duration-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Prev
          </button>
          <button
            onClick={handleNext}
            disabled={isLastChapter}
            className="shrink-0 rounded-xl primary px-4 py-2 font-bold text-white transition duration-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
