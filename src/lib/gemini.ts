import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface GardenPlan {
  title: string;
  description: string;
  plants: Array<{
    name: string;
    scientificName: string;
    why: string;
    care: string;
  }>;
  layout: string;
  tips: string[];
}

export async function generateGardenPlan(description: string): Promise<GardenPlan> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Design a garden based on this description: "${description}". Provide a detailed plan including plant recommendations, layout ideas, and general tips.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          plants: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                scientificName: { type: Type.STRING },
                why: { type: Type.STRING },
                care: { type: Type.STRING },
              },
              required: ["name", "scientificName", "why", "care"],
            },
          },
          layout: { type: Type.STRING },
          tips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["title", "description", "plants", "layout", "tips"],
      },
    },
  });

  return JSON.parse(response.text);
}
