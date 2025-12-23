import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import fs from "fs/promises";
import os from "os";
import path from "path";

export async function fetchAndExtractPdfText(fileUrl: string) {
  // Step 1 & 2: Fetch PDF and get Blob
  const response = await fetch(fileUrl);
  if (!response.ok) throw new Error("Failed to fetch PDF");

  const blob = await response.blob();

  // Step 3: Convert Blob to ArrayBuffer
  const arrayBuffer = await blob.arrayBuffer();

  

  // Step 6: Use PDFLoader to load PDF text
  const loader = new PDFLoader(new Blob([arrayBuffer]));
  const docs = await loader.load();


  // Combine all page texts into a single string
  return docs.map(doc => doc.pageContent).join("\n");


}
