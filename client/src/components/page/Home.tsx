import { MagnifyingGlassIcon, PlusIcon, StarIcon } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_ROUTES } from "../../constats/API_ROUTES";

export interface Categories {
  id: number;
  category: string;
}

export interface CategoriesMap {
  data: Categories[]
}

export interface Books {
  name: string;
  author: string;
  rating: number;
  id: number;
}

export interface BooksMap {
  data: Books[]
}

export default function Home() {
  const navigate = useNavigate()
  const [activeCategories, setActiveCategories] = useState<number>(1);
  const getCategories = useQuery({
    queryKey: ["get-categories"],
    queryFn: async () => {
      const res = await axios.get<CategoriesMap>(API_ROUTES.CATEGORIES.GET)
      return res.data;
    }
  })
  const categories = getCategories.data?.data ?? []

  const getBooksById = useQuery({
    enabled: activeCategories !== null,
    queryKey: ["get-books-id", activeCategories],
    queryFn: async () => {
      const res = await axios.get<BooksMap>(API_ROUTES.BOOKS.GETBYID(String(activeCategories)))
      return res.data;
    }
  })

  const books = getBooksById.data?.data ?? []

  return (
    <div className="mt-6 p-4">
      {/* head */}
      <div className="flex justify-between">
        <div>
          <h1 className="text-xl font-bold">Hello Albert!</h1>
          <p className="text-neutral-500">Find your favourite Ebook</p>
        </div>
        <div className="flex justify-between items-center gap-3">
          <button
            className="hover:cursor-pointer"
            onClick={() => navigate("/search")}
          >
            <MagnifyingGlassIcon size={25} />
          </button>
          <div
            className="bg-[#E6DDFB]/40 p-2 rounded-xl font-extrabold"
            onClick={() => navigate("/create/books")}
          >
            <PlusIcon size={25} />
          </div>
        </div>
      </div>
      {/* second Part */}
      <div className="flex bg-neutral-50 p-3 rounded-xl mt-5 gap-4">
        <div className="w-40">
          <img
            src="https://m.media-amazon.com/images/I/81l3rZK4lnL.jpg"
            alt="Ikagai: THe Japanese Secret to a Long and Happy Life"
            className="rounded-xl"
          />
        </div>
        <div className="mb-4 flex flex-col justify-between">
          <div>
            <div>
              <h2
                className="text-lg font-bold">
                Ikigai: The Japanese Secret to...
              </h2>
              <p className="text-neutral-600">by Héctor García and Francesc Miralles</p>
            </div>
            <div className="flex gap-1 items-center text-sm">
              <StarIcon weight="fill" color="orange" />
              <p>4.5</p>
              <p className="text-neutral-500 text-sm">(reviews)</p>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between">
              <p className="text-[#8C72E6]">
                Chapter 1
              </p>
              <p className="text-neutral-500">32%</p>
            </div>
            <div className="progress-loader">
              <div className="progress"></div>
            </div>
          </div>
        </div>
      </div>
      {/* categories */}
      <div className="mt-5">
        <h2 className="font-bold text-lg">Categories</h2>
        <div className="pt-2.5 flex gap-3 overflow-x-auto w-full pb-2">
          {categories.map((cat) => (
            <button className="shrink-0 text-neutral-500 transition duration-300 px-4 py-2 font-bold rounded-xl hover:cursor-pointer"
              key={cat.id}
              style={{
                backgroundColor: activeCategories === cat.id ? "#8C72E6" : "#eee",
                color: activeCategories === cat.id ? "#fff" : ""
              }}
              onClick={() => setActiveCategories(cat.id)}
            >
              {cat.category}
            </button>
          ))}
        </div>
      </div>
      {/* Books */}
      <div className="flex-wrap flex gap-2.5 items-center">
        {books.map((b) => (
          <div key={b.id}>
            <div className="w-45 h-70 pt-2">
              <img
                src="https://s26162.pcdn.co/wp-content/uploads/2018/02/gatsby-original2.jpg"
                alt="The Great Gatsby"
                className="rounded-xl w-full h-full object-cover"
              />
            </div>
            <div>
              <p>{b.name}</p>
              <p className="text-sm text-neutral-600">by {b.author}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}