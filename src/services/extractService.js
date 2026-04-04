import { createRequire } from "module";
import mammoth from "mammoth";
import Tesseract from "tesseract.js";

const require = createRequire(import.meta.url);

// pdf-parse-new
const pdfParse = require("pdf-parse-new");

export const extractText = async (type, buffer) => {

  if (type === "pdf") {
    const data = await pdfParse(buffer);
    return data.text;
  }

  if (type === "docx") {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  if (type === "image") {
    const { data } = await Tesseract.recognize(buffer, "eng");
    return data.text;
    
  }

  throw new Error("Unsupported file type");
};