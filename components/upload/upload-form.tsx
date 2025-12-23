"use client";

import React, { useRef } from "react";
import UploadFormInput from "./upload-form-input";
import { z } from "zod";
import { useUploadThing } from "@/utils/uploadthings";
import { useToast } from "@/hooks/use-toast";
import { generatePdfSummary, storePdfSummaryAction } from "@/action/upload-actions";
// import { Router, useRouter } from "next/router";
import { useRouter } from "next/navigation";


const MAX_FILE_SIZE = 24 * 1024 * 1024; // 24 MB

// Zod schema for file validation
const fileSchema = z.instanceof(File).refine(  (file) => file.type === "application/pdf", {
    message: "Only PDF files are allowed",
  })
  .refine((file) => file.size <= MAX_FILE_SIZE, {
    message: "File size must be less than 24 MB",
  });

export default function UploadForm() {
  const { toast } = useToast();
  const router = useRouter()
  // Reference to the <form> element.

// Lets you reset the form (formRef.current?.reset()) after upload success
  const formRef = useRef<HTMLFormElement>(null)



  /*"pdfUploader" → The server-side uploader you set up for PDFs.
startUpload → Function to start upload.
isUploading → Boolean to track upload state */

// it is given by thr uploadthinf hook
  const { startUpload, isUploading } = useUploadThing("pdfUploader", {
    onClientUploadComplete: (res) => {
      console.log("Uploaded:", res);
      toast({
        title: "Upload Successful 🎉",
        description: "Your PDF was uploaded successfully.",
      });
    },
    onUploadError: (err) => {
      console.error(`Upload failed: ${err.message}`);
      toast({
        title: "Upload Failed ❌",
        description: err.message,
        variant: "destructive",
      });
    },
    onUploadBegin: (file) => {
      console.log("Starting upload for:", file);
      toast({
        title: "Uploading...",
        description: `Uploading ${file} — please wait.`,
      });
    },
  });

// here toast was to pdf 

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const file = formData.get("file");

    if (!(file instanceof File)) {
      toast({
        title: "No File Selected ⚠️",
        description: "Please choose a PDF file before uploading.",
        variant: "destructive",
      });
      return;
    }

    // below is given by zod

    const validatedFields = fileSchema.safeParse(file);
    if (!validatedFields.success) {
      const firstMessage =
        validatedFields.error.issues?.[0]?.message ?? "Invalid file.";
      toast({
        title: "Invalid File ❌",
        description: firstMessage,
        variant: "destructive",
      });
      return;
    }

    const res = await startUpload([validatedFields.data]);
    if (!res) {
      toast({
        title: "Upload Failed ❌",
        description: "Something went wrong while uploading.",
        variant: "destructive",
      });
      return;
    }

    console.log("Upload response:", res);

    //res below is passes as prop to generatesummaryfunction
    const summary = await generatePdfSummary(res)
    console.log(summary)

    const {data=null,message =null } = summary || {};

    if(data){
      let storeResult:any;
       toast({
        title: "Saving Pdf📁",
        description: "Hang tight, we are saving pdf.",
   
      });
    //  formRef.current?.reset();
     if(data.summary){
      storeResult  =await storePdfSummaryAction({
        
        fileUrl:res[0].serverData.file.url,
        summary:data.summary,
        title:data.title,
        fileName:file.name,
        
      });
          toast({
        title: "Summary Generated",
        description: "succesfully saved pdf.",
   
      });
      formRef.current?.reset();
      router.push(`summaries/${storeResult.data.id}`)
      
     }
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 flex justify-center w-full">
      <UploadFormInput onSubmit={handleSubmit} />
      {isUploading && (
        <p className="mt-4 text-sm text-gray-500">Uploading...</p>
      )}
    </section>
  );
}
