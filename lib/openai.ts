import { SUMMARY_SYSTEM_PROMPT } from "@/utils/prompts";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateSummaryFromOpenAI(pdfText: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: SUMMARY_SYSTEM_PROMPT },
        { role: "user", 
        content: `Transform this document into engaging ,easy -to read summary with contextually relavant 
        emojis and proper markdown formatting:\n\n${pdfText}`},
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return response.choices[0]?.message?.content ?? "No summary generated.";
  } catch (error: any) {
    console.error("OpenAI API error:", error);

    // Handle quota exceeded error specifically (optional)
    if (error.code === "insufficient_quota" || error.status === 429) {
      throw new Error("API quota exceeded. Please try again later.");
    }

    throw new Error(error.message || "Failed to generate summary");
  }
}
