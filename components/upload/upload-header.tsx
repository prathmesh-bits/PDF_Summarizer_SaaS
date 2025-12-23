import React from "react";
import { Badge } from "@/components/ui/badge";
import { UploadCloud } from "lucide-react";

export default function UploadHeader() {
  return (
    <div className="flex flex-col items-center space-y-4 max-w-2xl">

      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-30"
      >
        <div
          style={{
            clipPath:
              "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] 
          -translate-x-1/2 rotate-[30deg] 
          bg-gradient-to-br from-blue-500 via-teal-400 to-yellow-300 
          opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
        />
      </div> */}















      {/* Gradient Badge */}
      <div className="relative p-[2px] rounded-full  ">
        <div className="rounded-full border border-blue-500 bg-white px-5 py-1.5 shadow-sm">
          <Badge
            variant="secondary"
            className="flex items-center space-x-2 text-sm sm:text-base font-medium bg-transparent"
          >
            <UploadCloud className="h-5 w-5 text-blue-600 animate-pulse" />
            <span>Upload Your PDF</span>
          </Badge>
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl py-4 font-extrabold text-slate-900 text-center">
        Upload{" "}
        <span className="relative inline-block">
          <span className="relative z-10 px-1 text-blue-700">Your</span>
          <span
            className="absolute inset-0 bg-yellow-300/60 rounded-md -skew-y-1 -rotate-1"
            aria-hidden="true"
          ></span>
        </span>{" "}
        PDF Document
      </h1>

      {/* Subheading */}
      <h2 className="text-base sm:text-lg text-slate-600 max-w-lg">
        Let AI create a short and clear summary from your file
      </h2>
    </div>
  );
}
