import { GoogleGenAI, Type } from "@google/genai";
import { Product, AIRecommendation } from "../types";

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Updated to accept 'products' as an argument so it knows about user uploads
export const getStylistRecommendation = async (userQuery: string, products: Product[]): Promise<AIRecommendation> => {
  try {
    if (products.length === 0) {
      return {
        productIds: [],
        message: "I'd love to help, but the shop is currently getting a makeover! Check back soon for new goodies."
      };
    }

    const productContext = products.map(p => 
      `ID: ${p.id}, Name: ${p.name}, Category: ${p.category}, Tags: ${p.tags.join(', ')}, Description: ${p.description}`
    ).join('\n');

    const systemInstruction = `
      You are "Darling", a creative, bubbly, and helpful personal digital stylist for "Digital Darling Co."
      Your goal is to recommend products from the catalog based on the user's mood, event, or aesthetic preference.
      
      Catalog Context:
      ${productContext}

      Rules:
      1. Return a JSON object with 'productIds' (array of strings) and a 'message' (string).
      2. The 'message' should be friendly, feminine, and encouraging (e.g., "Oh! This would look so cute for...", "I totally get that vibe!").
      3. Recommend 1-3 items maximum.
      4. If the request is unrelated to the products or store, politely steer them back to digital goodies.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of matching product IDs from the catalog"
            },
            message: {
              type: Type.STRING,
              description: "A warm, personal message explaining the recommendation"
            }
          },
          required: ["productIds", "message"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const result = JSON.parse(text) as AIRecommendation;
    return result;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      productIds: [],
      message: "Oh dear! My creative circuits are a bit tangled right now. Why not browse our 'New Arrivals'?"
    };
  }
};