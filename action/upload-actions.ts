"use server";

import { fetchAndExtractPdfText } from "@/lib/langchain";
import { generateSummaryFromOpenAI } from "@/lib/openai";
import { generateSummaryFromGemini } from "@/lib/geminiai"; // Import Gemini fallback
import { auth } from "@clerk/nextjs/server";
import { getDbConnection } from "@/lib/db";
import { formatFilenameAsTitle } from "@/utils/format-utils";
import { revalidatePath } from "next/cache";

export async function generatePdfSummary(
  uploadResponse: Array<{
    serverData: {
      userId: string;
      file: {
        url: string;
        name: string;
      };
    };
  }>
) {
  if (!uploadResponse || uploadResponse.length === 0) {
    return {
      success: false,
      message: "File upload failed",
      data: null,
    };
  }
  // here i havd used destruting of given data or coming data
  const {
    serverData: {
      userId,
      file: { url: pdfUrl, name: fileName },
    },
  } = uploadResponse[0];

  if (!pdfUrl) {
    return {
      success: false,
      message: "File upload failed",
      data: null,
    };
  }

  try {
    // Step 1: Extract text from the PDF
    const pdfText = await fetchAndExtractPdfText(pdfUrl);
    console.log({ pdfText });

    let summary: string;

    // Step 2: Try OpenAI first
    try {
      summary = await generateSummaryFromOpenAI(pdfText);
    } catch (openAiError: any) {
      console.warn("OpenAI failed, switching to Gemini:", openAiError.message);

      // Step 3: Fallback to Gemini
      summary = await generateSummaryFromGemini(pdfText);
      console.log(summary)
    }


const formattedFileName= formatFilenameAsTitle(fileName);

    return {
      success: true,
      message: "PDF summary generated successfully",
      data: {
     title:formattedFileName,
        summary,
      },
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "An error occurred while processing PDF",
      data: null,
    };
  }
}







async function savePdfSummary({
  userId,
  fileUrl,
  summary,
  title,
  fileName
}: {
  userId: string;
  fileUrl: string;
  summary: string;
  title?: string;
  fileName?: string;
}) {
  try {
    const sql = await getDbConnection();

    const result = await sql`
      INSERT INTO pdf_summaries (
        user_id,
        original_file_url,
        summary_text,
        title,
        file_name
      )
      VALUES (
        ${userId},
        ${fileUrl},
        ${summary},
        ${title || null},
        ${fileName || null}
      )
    `;

    return { success: true ,id: result[0].id};
  } catch (error) {
    console.error("Error saving pdf summary:", error);
    throw error;
  }
}
export async function storePdfSummaryAction({
  fileUrl,
  summary,
  title,
  fileName,
}: {
  fileUrl: string;
  summary: string;
  title?: string;
  fileName?: string;
}) {
  let savedSummary;
  try {
    const { userId } = await auth();
    if (!userId) {
      return {
        success: false,
        message: "User not authenticated",
        data: null,
      };
    }

    savedSummary = await savePdfSummary({
      userId,
      fileUrl,
      summary,
      title,
      fileName,
    });

    if (!savedSummary || !savedSummary.success) {
      return {
        success: false,
        message: "Failed to save pdf summary",
        data: null,
      };
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message || "An error occurred while processing PDF"
          : "Unknown error",
      data: null,
    };
  }

  revalidatePath(`/summaries/${savedSummary.id}`);

  return {
    success: true,
    message: "Saved PDF summary",
    data: {
      id: savedSummary.id,
    },
  };
}

