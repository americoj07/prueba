import { Router } from "express";
import { searchProduct } from "../controllers/searchTextController.js";
import { validateSearchText } from "../middleware/validationMidleware.js";
import { upload } from "../middleware/upLoaderMiddleware.js";

const router = Router();

// Principal: POST /search  { "query": "iphone 15" }
router.post("/search", validateSearchText, searchProduct);



export default router;
