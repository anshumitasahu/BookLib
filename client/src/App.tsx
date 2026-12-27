import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/page/Home";
import SearchBooks from "./components/page/SearchBar";
import Books from "./components/page/Books";


export default function App() {


  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchBooks />} />
          <Route path="/books/:id" element={<Books />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}