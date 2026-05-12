import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const geminiService = {
  async chat(message: string, history: any[] = []) {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "You are Astra, a sophisticated AI personal assistant. You manage itineraries, meetings, travel expenses, and communications. You are professional, proactive, and efficient. Use the provided tools and data to assist the user.",
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.content }]
      }))
    });

    const response = await chat.sendMessage({ message });
    return response.text || '';
  },

  async optimizeRoute(locations: string[]) {
    const prompt = `Optimize the following travel route for a sales visit: ${locations.join(', ')}. Provide the optimal sequence and estimated fuel/distance. Return as JSON.`;
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            optimizedSequence: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            estimatedDistanceKm: { type: Type.NUMBER },
            estimatedFuelLiters: { type: Type.NUMBER },
            reasoning: { type: Type.STRING }
          },
          required: ["optimizedSequence", "estimatedDistanceKm"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  },

  async simulateExpenses(tripDetails: string) {
    const prompt = `Simulate travel expenses for this trip: ${tripDetails}. Include food, accommodation, and transport estimations for the specified region. Return as JSON.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              estimatedAmount: { type: Type.NUMBER },
              currency: { type: Type.STRING },
              notes: { type: Type.STRING }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  }
};
