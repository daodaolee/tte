import { GoogleGenAI, Type } from "@google/genai";
import { QuizData, Language } from "../types";

export const generateSkinConsultation = async (data: QuizData, lang: Language): Promise<string> => {
  // Simulation fallback if API key is missing
  if (!process.env.API_KEY) {
    return lang === Language.EN 
      ? "Demo Mode: Based on your dry skin and concerns about aging, we recommend a hydration-focused routine starting with the Lumina Glow Serum."
      : "演示模式：基于您的干性皮肤和抗衰老需求，我们建议您使用以补水为重点的护肤方案，首先尝试 Lumina Glow 精华液。";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      You are a professional dermatologist and beauty consultant.
      The user has the following profile:
      - Skin Type: ${data.skinType}
      - Concerns: ${data.concerns.join(', ')}
      - Age Range: ${data.ageRange}
      
      Please provide a concise, 2-paragraph recommendation for a skincare routine. 
      Mention specific types of ingredients they should look for (e.g., Retinol, Hyaluronic Acid).
      Respond in this language: ${lang === Language.ZH ? 'Chinese (Simplified)' : 'English'}.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster response on simple tasks
      }
    });

    return response.text || "Unable to generate recommendation.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, our AI consultant is currently unavailable. Please try again later.";
  }
};