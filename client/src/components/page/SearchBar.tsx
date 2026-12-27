import { ArrowLeftIcon, MagnifyingGlassIcon, StarIcon } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_ROUTES } from "../../constats/API_ROUTES";
import axios from "axios";
import type { BooksMap } from "./Home";

export default function SearchBooks() {
  const [books, setBooks] = useState("")
  const navigate = useNavigate()

  const getBooks = useQuery({
    queryKey: ["get-books"],
    queryFn: async () => {
      const res = await axios.get<BooksMap>(API_ROUTES.BOOKS.GET)
      return res.data;
    }
  })

  const book = getBooks.data?.data ?? []

  return (
    <div className="mt-6 p-4">
      <div className="flex justify-between items-center gap-3">
        <button
          onClick={() => navigate("/")}
          className="p-4 bg-neutral-50 rounded-xl hover: cursor-pointer"
        >
          <ArrowLeftIcon />
        </button>
        <div className="flex justify-between items-center w-full px-6 py-3 bg-neutral-50 rounded-xl">
          <div className="flex items-center gap-1">
            <MagnifyingGlassIcon size={20} />
            <input
              type="text"
              value={books}
              onChange={(e) => setBooks(e.target.value)}
              placeholder="Historical"
              className="w-full min-w-0 bg-transparent outline-none"
            />
          </div>
          <div
            onClick={() => setBooks("")}
            className="bg-black text-white px-2.5 py-1 rounded-lg text-center text-sm font-bold"
          >
            x
          </div>
        </div>
      </div>
      {/* books */}
      <div>
        {book.map((b) => (
          <div
            onClick={() => navigate(`/books/${b.id}`)}
            className="flex bg-neutral-50 p-3 rounded-xl mt-5 gap-4"
            key={b.id}
          >
            <div className="w-35 h-40">
              <img
                src="https://m.media-amazon.com/images/I/81l3rZK4lnL.jpg"
                alt="Ikagai: THe Japanese Secret to a Long and Happy Life"
                className="rounded-xl w-full h-full object-cover"
              />
            </div>
            <div className="mb-4 flex flex-col justify-between">
              <div className="flex flex-col gap-1.5">
                <h2
                  className="text-md font-bold">
                  {b.name}
                </h2>
                <p className="text-neutral-600 text-sm">by {b.author}</p>
              </div>
              <div className="flex gap-1 items-center">
                <StarIcon weight="fill" color="orange" />
                <p>{b.rating}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

  )
}