import { searchImageService } from "../services/searchService.js";

export const searchByImage = async (req, res, next) => {
  try {
    // req.file contiene: buffer, mimetype, originalname, etc.
    const result = await searchImageService(req.file);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
