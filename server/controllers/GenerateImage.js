import * as dotenv from "dotenv";
import { createError } from "../error.js";

dotenv.config();

// Controller to generate Image using Pollinations.ai (free, no API key required)
export const generateImage = async (req, res, next) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return next(createError(400, "Prompt is required"));
    }

    // Pollinations.ai free image generation endpoint
    const seed = Math.floor(Math.random() * 1000000);
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      prompt
    )}?width=1024&height=1024&seed=${seed}&nologo=true`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Image generation failed with status ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const generatedImage = Buffer.from(arrayBuffer).toString("base64");

    res.status(200).json({ photo: generatedImage });
  } catch (error) {
    next(createError(error.status || 500, error.message));
  }
};
