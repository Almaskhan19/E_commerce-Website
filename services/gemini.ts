
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIRecommendations = async (query: string, products: Product[]): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is looking for: "${query}". 
      Available products: ${products.map(p => `${p.id}: ${p.name} (${p.description})`).join(', ')}.
      Return ONLY a JSON array of product IDs that best match the user's intent. Do not include any other text.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return [];
  }
};

export const generateProductDescription = async (name: string, category: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a sophisticated, 2-sentence marketing description for a high-end product named "${name}" in the "${category}" category.`,
    });
    return response.text.trim();
  } catch (error) {
    return "Premium quality product designed for excellence.";
  }
};
