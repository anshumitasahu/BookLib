import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/page/Home";
import SearchBooks from "./components/page/SearchBar";
import Books from "./components/page/Books";
import CreateBook from "./components/page/CreateBooks";


export default function App() {


  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchBooks />} />
          <Route path="/books/:id" element={<Books />} />
          <Route path="/create/books" element={<CreateBook />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}