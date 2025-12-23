import { createUploadthing, type FileRouter, UploadThingError } from "uploadthing/server";
import { currentUser } from "@clerk/nextjs/server";

const f = createUploadthing();

export const ourFileRouter = {
  pdfUploader: f({ pdf: { maxFileSize: "32MB" } }) // Only allow PDFs, max 32MB
    .middleware(async () => {
      const user = await currentUser();
      if (!user) throw new UploadThingError("Unauthorized");

      return { userId: user.id }; // Pass userId as metadata
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Upload completed for user id:", metadata.userId);
      console.log("File URL:", file.url);

      // Optionally, save file info to your database here

      return { success: true, file, userId: metadata.userId };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
