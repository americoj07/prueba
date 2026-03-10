import { Router } from 'express';
import { searchByImage } from '../controllers/imageController.js';
import { validateSearchImage } from '../middleware/validationMidleware.js';
import { upload } from '../middleware/upLoaderMiddleware.js';

const router = Router()

// Imagen: POST /search/image  (form-data: image=<archivo>)
router.post(
  "/image",
  upload.single("image"),
  validateSearchImage,
  searchByImage
);


export default router;
