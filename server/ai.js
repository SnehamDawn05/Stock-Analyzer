import { AI_API_KEY } from "./config.js";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: AI_API_KEY
});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: "Who is the best footbal player? Give only one name",
  });

  console.log(response.text);
}

main();