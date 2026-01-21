import { GoogleGenAI, Type } from "@google/genai";
import { DeepfakeAnalysisResult, PhishingAnalysisResult } from "../types";

const API_KEY = process.env.API_KEY || '';

// Safely initialize GenAI only if key is present to avoid immediate crash
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const analyzeDeepfakeMedia = async (
  base64Data: string,
  mimeType: string
): Promise<DeepfakeAnalysisResult> => {
  if (!ai) throw new Error("API Key missing");

  const model = "gemini-3-flash-preview";

  const prompt = `
    Analyze this media file for indicators of deepfake technology.
    Look for:
    1. Unnatural audio artifacts, robotic intonation, or lack of breath sounds.
    2. If video: lip-sync mismatches, unnatural blinking, warping around face edges, or lighting inconsistencies.
    3. Synthetic speech patterns.

    Return a JSON response with:
    - score: number (0-100), 100 being highly likely deepfake.
    - verdict: string (e.g., "Likely Authentic", "Suspicious", "High Probability of Deepfake")
    - reasoning: string (detailed explanation)
    - artifacts: string[] (list of specific artifacts found)
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            verdict: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            artifacts: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["score", "verdict", "reasoning", "artifacts"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as DeepfakeAnalysisResult;

  } catch (error) {
    console.error("Deepfake analysis failed:", error);
    throw error;
  }
};

export const analyzePhishingContent = async (text: string): Promise<PhishingAnalysisResult> => {
  if (!ai) throw new Error("API Key missing");

  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze the following SMS or text content for phishing or social engineering attempts.
    Content: "${text}"

    Return JSON.
  `;

  try {
     const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isPhishing: { type: Type.BOOLEAN },
            riskLevel: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"] },
            explanation: { type: Type.STRING }
          },
          required: ["isPhishing", "riskLevel", "explanation"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("No response");
    return JSON.parse(resultText) as PhishingAnalysisResult;

  } catch (error) {
    console.error("Phishing analysis failed:", error);
    throw error;
  }
};
