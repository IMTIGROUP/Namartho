
import { GoogleGenAI, Type } from "@google/genai";
import { NameDetails } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeName = async (name: string): Promise<NameDetails> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const prompt = `
    Analyze the name "${name}". 
    Provide the details in Bengali (Bangla).
    If the name is in English or another language, transliterate it to Bangla for the 'banglaSpelling' field.
    1. banglaSpelling: The name written in Bengali script.
    2. meaning: The meaning of the name in Bengali.
    3. origin: The language or culture of origin (e.g., Arabic, Sanskrit, Persian, English) written in Bengali.
    4. history: A paragraph explaining the historical context, etymology, or significance of the name in Bengali.
    5. famousPeople: A list of 2-3 famous historical or contemporary people with this name.
    6. personalityTraits: A list of 3 adjectives describing the typical personality associated with this name (astrology/numerology style) in Bengali.
    7. rashi: The specific Vedic Rashi (Zodiac Sign) associated with the first letter of this name in Bengali (e.g., মেষ, বৃষ, মিথুন).
    8. rashifol: A short prediction or horoscopic characteristic description for this name/rashi in Bengali.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          banglaSpelling: { type: Type.STRING },
          meaning: { type: Type.STRING },
          origin: { type: Type.STRING },
          history: { type: Type.STRING },
          famousPeople: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
              },
            },
          },
          personalityTraits: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          rashi: { type: Type.STRING },
          rashifol: { type: Type.STRING },
        },
        required: ["banglaSpelling", "meaning", "origin", "history", "famousPeople", "personalityTraits", "rashi", "rashifol"],
      },
    },
  });

  if (!response.text) {
    throw new Error("Failed to generate content");
  }

  const parsedData = JSON.parse(response.text) as NameDetails;
  return parsedData;
};
