import express from "express";
import { uploadMedia, getMedia, deleteMedia } from "../controllers/mediaController.js";
import protect from "../middleware/authMiddleware.js";
import multer from "multer";
import path from "path";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({});
const upload = multer({ storage });

router.route("/").get(protect, getMedia).post(protect, upload.single("file"), uploadMedia);
router.route("/:id").delete(protect, deleteMedia);

export default router;
