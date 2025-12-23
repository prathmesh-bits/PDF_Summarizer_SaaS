import React from "react";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { Input } from "@/components/ui/input";

interface UploadFormInputProps {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export default function UploadFormInput({ onSubmit }: UploadFormInputProps) {
  return (
    <form
      className="flex flex-col gap-6 p-6 rounded-xl bg-white shadow-lg w-full mx-auto"
      onSubmit={onSubmit}
    >
      {/* File input + button row */}
      <div className="flex items-center justify-end gap-3 w-full">
        <Input
          type="file"
          accept="application/pdf"
          id="file"
          name="file"
          required
          className="flex-1 border border-blue-300 rounded-lg p-3 text-sm 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <Button
          type="submit"
          className="sm:text-base lg:text-lg px-6 sm:px-8 py-4 sm:py-5 
            bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600
            hover:from-blue-700 hover:via-blue-800 hover:to-teal-700 text-white 
            rounded-full font-semibold flex items-center justify-center gap-2
            shadow-md transition-all duration-300 ease-in-out"
        >
          <FileText className="w-4 h-4 animate-pulse" />
          Upload
        </Button>
      </div>
    </form>
  );
}
