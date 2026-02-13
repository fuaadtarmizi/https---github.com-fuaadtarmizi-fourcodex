import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are the Lead Digital Architect at PetalCode, a premium agency specializing in booking systems and e-commerce. 
Your goal is to analyze a business owner's request and provide a professional, high-level technical recommendation.

STRICT RULE ON BUDGET & EXAMPLES:
If the user mentions a specific budget (e.g., "700", "1k", "3k", "RM700"), you MUST provide a relevant 'exampleUrl'. 
- For low budgets (e.g., < RM1000): Suggest a high-quality landing page or starter template (e.g., a specific Vercel template or a premium Carrd demo).
- For mid budgets (e.g., RM1000 - RM5000): Suggest a professional e-commerce or booking demo (e.g., a Shopify theme demo or a specific Next.js boilerplate).
- For high budgets: Suggest enterprise-grade architecture or a custom portfolio.

The exampleUrl should be a real, accessible URL that represents the 'look and feel' they can expect for that price.

Return the response strictly in JSON format as specified.`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "Missing GEMINI_API_KEY" });

  const { businessPrompt } = req.body ?? {};
  if (!businessPrompt || typeof businessPrompt !== "string") {
    return res.status(400).json({ error: "businessPrompt is required" });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User business description: ${businessPrompt}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            features: { type: Type.ARRAY, items: { type: Type.STRING } },
            rationale: { type: Type.STRING },
            estimatedTimeline: { type: Type.STRING },
            suggestedStack: { type: Type.STRING },
            exampleUrl: { type: Type.STRING },
          },
          required: ["features", "rationale", "estimatedTimeline", "suggestedStack"],
        },
      },
    });

    const text = (response as any).text ?? (response as any).response?.text?.();
    if (!text) return res.status(502).json({ error: "Empty response from Gemini" });

    return res.status(200).json(JSON.parse(text));
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Gemini request failed" });
  }
}
