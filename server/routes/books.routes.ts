import express from "express"
import { verifyInput } from "../middlewares/verifyInput";
import { CreateBook } from "../shared/books.model";
import { GetBooks, GetBooksByCategories, PostBooks, PostCoverImage } from "../controllers/books";

const router = express.Router();

router.post("/post/bookUrl", PostCoverImage)
router.post("/post", verifyInput(CreateBook), PostBooks);
router.get("/get", GetBooks);
router.get("/get/:id", GetBooksByCategories)

export default router;