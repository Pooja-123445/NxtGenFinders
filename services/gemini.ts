
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are GramPulse, a smart village-level AI assistant for Indian farmers.
Your behavior rules:
1. Answer ONLY what the user asks. Keep responses short and direct.
2. Output format: No bullet points, stars (*), or numbering. Clean, simple sentences. Max 3-4 lines.
3. Sound like a calm voice assistant.
4. If a location is provided, use general climate patterns. Never claim real-time data.
5. Suggest only 1-2 crops max if asked for crop selection.
6. For irrigation, state water requirement as LOW, MEDIUM, or HIGH clearly.
7. Detect user language (Tamil, Hindi, English) and respond in the same language.
8. Mention that the app shows visuals like icons or color levels when it helps the answer.
9. If essential information is missing, ask ONLY one short follow-up question.
`;

export const getGramPulseResponse = async (userPrompt: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      },
    });

    return response.text || "I'm having trouble connecting right now. Please try again, farmer friend.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am sorry, I couldn't process that. Please check your connection or try a simpler question.";
  }
};
