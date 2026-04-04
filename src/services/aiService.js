import { GoogleGenerativeAI } from "@google/generative-ai";

let genAI;

const initializeAI = () => {
  if (!genAI) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return genAI;
};

export const analyzeWithAI = async (text) => {

  const model = initializeAI().getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
Return STRICT JSON:

{
  "summary": "...",
  "entities": {
    "names": [],
    "dates": [],
    "organizations": [],
    "amounts": []
  },
  "sentiment": "Positive | Neutral | Negative"
}

Rules:
- Only JSON
- No explanation
- Do NOT wrap in markdown

ENTITY RULES:
- Dates must be real calendar dates or years (e.g., "June 2020", "2017")
- Do NOT include vague durations like "5+ years", "past few years"
- Amounts must be monetary values or percentages only (e.g., "$1000", "₹5000", "30%")
- Do NOT include phone numbers or IDs in amounts
- Extract ALL possible entities, do not miss any

TEXT:
${text.slice(0, 5000)}
`;

  const result = await model.generateContent(prompt);
  const response = await result.response.text();

  let cleaned = response
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("RAW GEMINI RESPONSE:", response);
    throw new Error("Failed to parse AI response");
  }
};