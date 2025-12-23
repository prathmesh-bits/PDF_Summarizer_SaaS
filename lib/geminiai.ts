import { GoogleGenerativeAI } from "@google/generative-ai";
import { SUMMARY_SYSTEM_PROMPT } from "@/utils/prompts"; // Assuming this prompt is still relevant

const API_KEY = process.env.GEMINI_API_KEY; // You'll need a Gemini API Key

if (!API_KEY) {
  throw new Error(
    "GEMINI_API_KEY environment variable is not set. Please set it."
  );
}

// Access your API key (replace with your actual API key or environment variable)
const genAI = new GoogleGenerativeAI(API_KEY);

export async function generateSummaryFromGemini(
  pdfText: string
): Promise<string> {
  try {
    // For text-only input, use the gemini-pro model
    // You might experiment with other models like 'gemini-1.5-pro' if available
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash",
        generationConfig:{
            temperature:0.7,
            maxOutputTokens:1500
        }
     });

    // Construct the full prompt including the system prompt idea
    // Gemini models generally work best with a single user turn containing all context
    const fullPrompt = `${SUMMARY_SYSTEM_PROMPT}\n\nTransform this document into engaging, easy-to-read summary 
    with contextually relevant emojis and proper markdown formatting:\n\n${pdfText}`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    return text ?? "No summary generated.";
  } catch (error: any) {
    console.error("Gemini API error:", error);

    // Specific error handling for Gemini might differ from OpenAI.
    // Google Cloud errors usually have a 'code' and 'details' property.
    // For example, quota issues might have a code like 8 (RESOURCE_EXHAUSTED).
    if (error.code === 8 || error.message?.includes("RESOURCE_EXHAUSTED")) {
      throw new Error("API quota exceeded. Please try again later.");
    }

    throw new Error(error.message || "Failed to generate summary");
  }
}