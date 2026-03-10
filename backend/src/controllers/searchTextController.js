import { searchService } from "../services/searchService.js";

export const searchProduct = async (req, res, next) => {
  try {
    const { query } = req.body;
    const result = await searchService(query);
    res.json(result);
  } catch (error) {
    next(error);
  }
};




