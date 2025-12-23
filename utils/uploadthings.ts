// utils/uploadthing.ts
import { generateReactHelpers } from "@uploadthing/react";
import type { OurFileRouter } from "@/app/api/uploadthing/core"; // adjust path if needed

export const { uploadFiles, useUploadThing } =
  generateReactHelpers<OurFileRouter>();
