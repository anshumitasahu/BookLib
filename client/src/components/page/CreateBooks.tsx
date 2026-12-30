import { ArrowLeftIcon, InfoIcon, XIcon } from "@phosphor-icons/react";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_ROUTES } from "../../constats/API_ROUTES";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CreateBooks } from "../../shared/books.model";
import type { CategoriesMap } from "./Home";

export interface Books {
  id?: number;
  name: string;
  author: string;
  rating: number;
  coverImage: File;
  categoryIds: number[];
}

export interface Chapters {
  number: number;
  title: string;
  context: string;
  bookId: number;
}


export default function CreateBook() {
  const [isNext, setIsNext] = useState(false);
  const [showImg, setShowImg] = useState(true);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [rating, setRating] = useState("1");
  const [categoryIds, setCategoryIds] = useState<number[]>([]);

  const [number, setNumber] = useState("");
  const [title, setTitle] = useState("");
  const [context, setContext] = useState("");
  const [bookId, setBookId] = useState<number | null>(null);

  // const postBookImgUrl = useMutation({
  //   mutationFn: async () => {
  //     return "test";
  //   }
  // });

  const postBookImgUrl = useMutation({
    mutationFn: async (data: File) => {
      const res = await axios.post(API_ROUTES.BOOKS.POSTIMGURL, {
        filename: data.name,
        mimetype: data.type
      })

      console.log("Img res:", res.data);
      return res.data
    }
  })

  // if (!coverImage) { return <p>Error</p> };

  // const img = postBookImgUrl.mutate(coverImage)

  const postBooks = useMutation({
    mutationFn: async (data: Books) => {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("author", data.author);
      formData.append("rating", String(data.rating));
      formData.append("categoryIds", JSON.stringify(data.categoryIds));
      formData.append("coverImage", data.coverImage);

      console.log(data.coverImage);
      console.log(data.coverImage instanceof File);

      const res = await axios.post(
        API_ROUTES.BOOKS.POST,
        formData
      );

      return res.data;
    },

    onSuccess: (response) => {
      alert("Created your book");
      setBookId(response.data.id);
      setIsNext(true);
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        console.log(JSON.stringify(error.response?.data?.errors, null, 2));
        console.log("STATUS:", error.response?.status);
        console.log("BACKEND ERROR:", error.response?.data);
      } else {
        console.log(error);
      }
    }
  });

  const handlePost = () => {
    const result = CreateBooks.safeParse({
      name,
      author,
      rating: Number(rating),
      coverImage,
      categoryIds
    });

    if (!result.success) {
      console.log(result.error.flatten());
      return;
    }

    postBooks.mutate(result.data);
    // postBookImgUrl.mutate()z
  };

  const getCategories = useQuery({
    queryKey: ["get-categories"],
    queryFn: async () => {
      const res = await axios.get<CategoriesMap>(API_ROUTES.CATEGORIES.GET)
      return res.data;
    }
  })
  const categories = getCategories.data?.data ?? []

  const postChapters = useMutation({
    mutationFn: async (data: Chapters) => {
      const res = await axios.post(API_ROUTES.CHAPTERS.POST, data)
      return res.data
    },
    onSuccess: () => {
      alert("Created one chapter");

      setTitle("");
      setNumber("");
      setContext("");
    }
  })

  const handleChapter = () => {
    if (bookId === null) {
      console.log("Book ID missing");
      return;
    }

    const chapterData = {
      number: Number(number),
      title,
      context,
      bookId
    };

    console.log("SENDING CHAPTER DATA:", chapterData);

    postChapters.mutate(chapterData);
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    if (val.length < 1) return;

    if (!/^\d*\.?\d*$/.test(val)) return;

    const num = parseFloat(val);
    if (!isNaN(num) && (num < 1 || num > 5)) return;

    setRating(val);
  };

  const isNotValid = !name.trim() || !author.trim() || !rating || categoryIds.length === 0;

  return (
    <div className="mt-6 p-4">
      <div className="flex items-center gap-4">
        <button
          className="bg-neutral-50 p-2"
          onClick={() => navigate("/")}
        >
          <ArrowLeftIcon />
        </button>
        <h1>
          Create Book
        </h1>
      </div>
      {isNext === false && (
        <div className="pt-5 flex flex-col gap-4">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <p className="text-sm">Photo</p>
              <input
                type="file"
                accept="image/*"
                className="outline-0 border border-neutral-200 w-full px-3 py-1.5 rounded-lg"
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;
                  if (file && file.size > 5 * 1024 * 1024) {
                    alert("Image size must be 5MB or less!!!!!");
                    e.target.value = "";
                    return;
                  }
                  setCoverImage(file);
                  setShowImg(true);
                }}
              />
              <p className="text-xs text-neutral-500 flex items-center gap-1">
                <InfoIcon size={14} />
                Maximum image size: 5MB
              </p>
              {coverImage && showImg && (
                <div className="relative w-30">
                  <img
                    src={URL.createObjectURL(coverImage)}
                    alt="Book cover preview"
                    className="w-30"
                  />
                  <button
                    onClick={() => {
                      setCoverImage(null);
                      setShowImg(false);
                    }}
                    className="absolute -top-2 -right-2 bg-black/50 text-white rounded-full p-1"
                  >
                    <XIcon size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm">
              Book Name
            </p>
            <input
              type="text"
              className="outline-0 border border-neutral-200 w-full px-3 py-1.5 rounded-lg  focus:ring ring-neutral-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm">
              Author
            </p>
            <input
              type="text"
              className="outline-0 border border-neutral-200 w-full px-3 py-1.5 rounded-lg  focus:ring ring-neutral-500"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm">
              Ratings
            </p>
            <input
              type="number"
              className="outline-0 border border-neutral-200 w-full px-3 py-1.5 rounded-lg  focus:ring ring-neutral-500"
              value={rating}
              onChange={handleChange}
              onBlur={() => {
                if (rating.trim() === "") setRating("1");
              }}
              min={1}
              max={5}
              step={0.1}
            />
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm">
              Categories
            </p>
            <div className="flex flex-wrap gap-4">
              {categories.map((b) => (
                <button
                  className="shrink-0 text-neutral-500 transition duration-300 px-4 py-2 font-bold rounded-xl hover:cursor-pointer bg-[#eee]"
                  key={b.id}
                  onClick={() => setCategoryIds((p) => p.includes(b.id) ? p.filter((id) => id !== b.id) : [...p, b.id])
                  }
                  style={{
                    backgroundColor: categoryIds.includes(b.id) ? "#8C72E6" : "#efefef",
                    color: categoryIds.includes(b.id) ? "#fff" : "#999"
                  }}
                >
                  {b.category}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end relative group">
            <button
              className="shrink-0 text-white transition duration-300 px-4 py-2 font-bold rounded-xl hover:cursor-pointer primary disabled:hover:cursor-no-drop disabled:opacity-50"
              onClick={handlePost}
              disabled={isNotValid || postBooks.isPending}
            >
              Next
            </button>
            <span
              className="absolute right-0-translate-x-1/2 mb-2 px-2 bottom-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs text-neutral-500 font-bold flex items-center gap-2"
            >
              <InfoIcon />
              Submit and Next
            </span>
          </div>
        </div>
      )
      }

      {
        isNext && (
          <div className="pt-5 flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              <p className="text-sm">
                Title
              </p>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="outline-0 border border-neutral-200 w-full px-3 py-1.5 rounded-lg"
              />
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-sm">
                Chapter Number
              </p>
              <input
                type="number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="outline-0 border border-neutral-200 w-full px-3 py-1.5 rounded-lg"
              />
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-sm">
                Text
              </p>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                className="border border-neutral-200 w-full px-3 py-1.5 rounded-lg min-h-40 outline-0"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                className="shrink-0 text-white transition duration-300 px-4 py-2 font-bold rounded-xl hover:cursor-pointer bg-neutral-400"
                onClick={() => setIsNext(false)}
              >
                Prev
              </button>
              <button
                className="shrink-0 text-white transition duration-300 px-4 py-2 font-bold rounded-xl hover:cursor-pointer primary disabled:opacity-50"
                onClick={handleChapter}
                disabled={postChapters.isPending || bookId === null}
              >
                Submit
              </button>
            </div>
          </div>
        )
      }
    </div >
  )
}