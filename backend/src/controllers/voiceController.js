import { searchVoiceServices } from "../services/searchService.js";

export const searchVoice = async (req, res, next) => {
  try {
    const result = await searchVoiceServices(req.file);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
