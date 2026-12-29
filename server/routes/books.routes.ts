import express from "express"
import { verifyInput } from "../middlewares/verifyInput";
import { CreateBook } from "../shared/books.model";
import { GetBooks, GetBooksByCategories, PostBooks } from "../controllers/books";
import upload from "../middlewares/upload";

const router = express.Router();

router.post("/post", upload.single("coverImage"), verifyInput(CreateBook), PostBooks);
router.get("/get", GetBooks);
router.get("/get/:id", GetBooksByCategories)

export default router;