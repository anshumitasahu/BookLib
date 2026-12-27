import express from "express"
import { GetCategories, PostCategories } from "../controllers/categories";
import { verifyInput } from "../middlewares/verifyInput";
import { Categories } from "../shared/categories.model";

const router = express.Router();

router.post("/post", verifyInput(Categories), PostCategories);
router.get("/get", GetCategories);

export default router;