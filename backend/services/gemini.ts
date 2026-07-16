import { GoogleGenAI } from '@google/genai';
import { logger } from '../utils/logger';

let aiInstance: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not defined in the environment variables.');
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

// Generate smart summaries or metadata descriptions for directory listings
export async function generateCompanySummary(companyName: string, description: string): Promise<string> {
  try {
    const ai = getGeminiClient();
    const prompt = `Write a professional, single-sentence summary for an HR service company called "${companyName}" based on: "${description}"`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text?.trim() || '';
  } catch (error: any) {
    logger.error('Error generating summary from Gemini:', { error: error.message || error });
    return 'Summary unavailable.';
  }
}
