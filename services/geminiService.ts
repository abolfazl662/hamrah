
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeConfig = async (configLink: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this proxy configuration link and provide a short security/performance summary: ${configLink}`,
      config: {
        systemInstruction: "You are a network security expert. Analyze proxy links for potential security risks or latency issues based on their format and parameters. Keep it concise (under 50 words).",
      },
    });
    return response.text || "No analysis available.";
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return "Failed to analyze configuration.";
  }
};
