import { Handler } from '@netlify/functions';
import { GoogleGenAI } from '@google/genai';
import { INTELLIGENCE_RESOURCES } from '../../src/constants/intelligenceSources';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'mock' });
const MODEL_NAME = "gemini-1.5-flash";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { location, purpose, specificConcern, userProfile } = body;

    if (!process.env.GEMINI_API_KEY) {
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          priScore: 78,
          domainScores: [
            {
              domain: "security",
              r: 0.85, p: 1.0, c: 0.9, t: 0.8, weight: 0.4, value: 12, unit: "Incidents/mo",
              explanation: "Low crime rate in the specified area. General safety protocols recommended.",
              source: { name: "Global Security Index", url: "https://example.com" }
            },
            {
              domain: "health",
              r: 0.90, p: 1.2, c: 0.85, t: 0.9, weight: 0.3, value: 45, unit: "AQI",
              explanation: "No major health outbreaks. Standard travel vaccines apply.",
              source: { name: "WHO Alert System", url: "https://example.com" }
            }
          ],
          incidents: ["Minor pickpocketing reported in tourist areas last week."],
          recommendations: "Maintain standard situational awareness. Keep valuables secure in crowded areas."
        })
      };
    }

    // @ts-ignore
    const model = ai.getGenerativeModel({ model: MODEL_NAME });

    // Agent 1: Data Fetcher
    const agent1Prompt = `You are a high-level intelligence data fetcher for SUTRA. Target: ${location?.name}. Return JSON with security and environmental risk data.`;
    await model.generateContent(agent1Prompt);
    
    const mainPrompt = `You are the SUTRA Intelligence Engine. 
    Location: ${location?.name}
    Purpose: ${purpose}
    Concern: ${specificConcern}
    User: ${JSON.stringify(userProfile)}
    Context: ${JSON.stringify(INTELLIGENCE_RESOURCES)}
    
    Perform a deep multi-domain risk analysis using the PRI formula. 
    Return a JSON object with priScore, domainScores, incidents, and recommendations.`;

    // @ts-ignore
    const jsonModel = ai.getGenerativeModel({ 
      model: MODEL_NAME,
      generationConfig: { responseMimeType: "application/json" }
    });

    const result = await jsonModel.generateContent(mainPrompt);
    const analysis = JSON.parse(result.response.text());

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(analysis)
    };
  } catch (error: any) {
    console.error("Function Error:", error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: error.message || "Internal Server Error" })
    };
  }
};
