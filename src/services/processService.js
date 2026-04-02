import { extractText } from "./extractService.js";
import { cleanText } from "../utils/cleanText.js";
import { analyzeWithAI } from "./aiService.js";
import Tesseract from "tesseract.js";

export const processDocument = async (type, base64) => {

  const buffer = Buffer.from(base64, "base64");

  let text = await extractText(type, buffer);

  // Edge Case: If PDF extraction yields very little text, OCR as fallback is used. 
  if (type === "pdf" && (!text || text.trim().length < 20)) {
    console.log("Using OCR fallback");
    const { data } = await Tesseract.recognize(buffer, "eng");
    text = data.text;
  }

  // Edge case: If text is empty or too short
  if (!text || text.trim().length < 20) {
    throw new Error("Text extraction failed");
  }

  text = cleanText(text);

  const aiResult = await analyzeWithAI(text);

  //Post Processing: Filter out invalid dates 
  aiResult.entities.dates = aiResult.entities.dates.filter(d =>
    /\b\d{4}\b|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/i.test(d)
  );

  //Post Processing: Filter out invalid amounts (allow currency symbols or %)
  aiResult.entities.amounts = aiResult.entities.amounts.filter(a =>
    /₹|\$|%/.test(a)
  );



  return aiResult;
};