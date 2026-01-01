import { Router } from "express";
import { addCategory, getAllCategories, updateCategory } from "../controllers/Category";
const router = Router()

router.get("/getAllCategories",getAllCategories)
router.post("/updateCategories",updateCategory)
router.post("/addCategory",addCategory)

export default router;