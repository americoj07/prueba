import { Router } from "express";
import { searchVoice } from "../controllers/voiceController.js";
import { validateSearchVoice } from "../middleware/validationMidleware.js";
import { upload } from "../middleware/upLoaderMiddleware.js";

const router = Router();

router.post(
  "/voice",
  upload.single("voice"),
  validateSearchVoice,
  searchVoice
);

export default router;
