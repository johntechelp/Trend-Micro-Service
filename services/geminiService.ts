import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

try {
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.error("Failed to initialize GoogleGenAI", error);
}

export const generateSupportResponse = async (userQuery: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, the AI support assistant is currently offline. Please call +1 (510)-370-1986 for immediate assistance.";
  }

  try {
    const model = "gemini-2.5-flash";
    const systemInstruction = `You are a helpful, professional technical support assistant for a third-party service helping users with Trend Micro antivirus issues. 
    Your goal is to provide preliminary troubleshooting steps.
    ALWAYS end your response by suggesting they call our premium support line at +1 (510)-370-1986 for advanced help.
    Be concise and empathetic. 
    Disclaimer: Remind them you are an AI assistant.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I couldn't generate a response. Please call us at +1 (510)-370-1986.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "We are experiencing high traffic. Please call +1 (510)-370-1986 for immediate help.";
  }
};