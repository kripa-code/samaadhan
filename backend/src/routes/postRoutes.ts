import { Router } from "express";
import { createPost, getAllPosts, getPostById, updatePost, deletePost } from "../controllers/postController";
import { validatePost } from "../middleware/validation";

const router = Router();

router.post("/", validatePost, createPost);
router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.put("/:id", validatePost, updatePost);
router.delete("/:id", deletePost);

export default router;