
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getWaffleRecommendation = async (mood: string, cravings: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest a unique waffle topping combination from Waffee Street based on this mood: "${mood}" and these cravings: "${cravings}". Make it sound mouth-watering and fun.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Catchy name for the recommendation" },
            description: { type: Type.STRING, description: "Appetizing description of the combo" },
            why: { type: Type.STRING, description: "Why it matches the mood" }
          },
          required: ["title", "description", "why"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini recommendation error:", error);
    return null;
  }
};
