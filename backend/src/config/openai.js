import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateSummary = async (description) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",

    contents: `
You are a customer support ticket classifier.

Analyze the customer ticket below.

Rules:
1. Create a concise summary of maximum 2 lines.
2. Assign exactly one priority:
   - low: minor issue, general question, cosmetic issue
   - medium: normal issue that affects the customer but is not urgent
   - high: critical issue, payment problem, security issue, data loss, service completely unavailable
3. Return only the requested JSON.

Customer ticket:
${description}
`,

    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "object",
        properties: {
          summary: {
            type: "string",
          },
          priority: {
            type: "string",
            enum: ["low", "medium", "high"],
          },
        },
        required: ["summary", "priority"],
      },
    },
  });

  return JSON.parse(response.text);
};
export default generateSummary;
