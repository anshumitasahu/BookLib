import express from "express"
import { verifyInput } from "../middlewares/verifyInput";
import { CreateChapter } from "../shared/chapters.models";
import { GetChapters, PostChapters } from "../controllers/chapters";

const router = express.Router();

router.post("/post/:id", verifyInput(CreateChapter), PostChapters);
router.get("/get/:id", GetChapters);

export default router;