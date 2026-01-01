import { Router } from "express";
const router = Router();
import multer from "multer";
import { createBlog, getAllBlogs, getBlogBasedonId, searchBlogBasedOnTitle } from "../controllers/Blog";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const uploads = multer({ storage });

router.post(
  "/addBlog",
  uploads.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "featuredImage", maxCount: 1 },
  ]),
  createBlog
);

router.get("/getAllBlogs",getAllBlogs)
router.get("/getAllBlogs/:id",getBlogBasedonId)
router.post("/searchBlog",searchBlogBasedOnTitle)

export default router;
