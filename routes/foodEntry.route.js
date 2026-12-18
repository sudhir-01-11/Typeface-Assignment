import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { createFoodEntry } from "../controllers/foodEntry.controller.js";

const router = Router();

router.post("/createFoodEntry", upload.single("photo"), createFoodEntry);

export default router;