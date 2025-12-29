
import { GoogleGenAI, Type } from "@google/genai";
import { SKUData, InventoryAnalysis } from "../types";

export async function analyzeInventory(inventoryData: SKUData[]): Promise<InventoryAnalysis> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Analyze the following D2C inventory dataset and provide a comprehensive optimization report.
  Data: ${JSON.stringify(inventoryData)}
  
  Tasks:
  1. Identify SKUs at risk of stockout (Current Stock < Avg Daily Sales * Lead Time + Safety Stock).
  2. Identify SKUs at risk of overstock (Current Stock > 2 * Reorder Level).
  3. Provide replenishment recommendations: suggested reorder quantity and estimated days before stockout.
  4. Identify vendors with low fill rates (Received Quantity / Ordered Quantity).
  5. Suggest process improvement steps.
  6. Provide a short summary of inventory health.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          stockoutRisks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                skuId: { type: Type.STRING },
                skuName: { type: Type.STRING },
                reason: { type: Type.STRING },
                severity: { type: Type.STRING }
              },
              required: ["skuId", "skuName", "reason", "severity"]
            }
          },
          overstockRisks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                skuId: { type: Type.STRING },
                skuName: { type: Type.STRING },
                reason: { type: Type.STRING },
                severity: { type: Type.STRING }
              },
              required: ["skuId", "skuName", "reason", "severity"]
            }
          },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                skuId: { type: Type.STRING },
                skuName: { type: Type.STRING },
                suggestedQuantity: { type: Type.NUMBER },
                daysToStockout: { type: Type.NUMBER }
              },
              required: ["skuId", "skuName", "suggestedQuantity", "daysToStockout"]
            }
          },
          vendorPerformance: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                vendorName: { type: Type.STRING },
                fillRate: { type: Type.NUMBER },
                rating: { type: Type.STRING }
              },
              required: ["vendorName", "fillRate", "rating"]
            }
          },
          processImprovements: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          summary: {
            type: Type.OBJECT,
            properties: {
              healthStatus: { type: Type.STRING },
              shortSummary: { type: Type.STRING }
            },
            required: ["healthStatus", "shortSummary"]
          }
        },
        required: ["stockoutRisks", "overstockRisks", "recommendations", "vendorPerformance", "processImprovements", "summary"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
}
