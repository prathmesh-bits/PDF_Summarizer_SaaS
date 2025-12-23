import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative flex items-center justify-center text-center min-h-screen px-4 sm:px-6 lg:px-8 
    ">
      <div className="flex flex-col items-center space-y-6 max-w-3xl">
        {/* Badge */}
        <div className="relative p-[2px] rounded-full bg-gradient-to-r from-blue-400 via-blue-500 to-teal-500 animate-gradient-x">
          <div className="rounded-full border border-blue-500 bg-white px-6 py-2 shadow-sm">
            <Badge
              variant="secondary"
              className="flex items-center space-x-2 text-base font-medium bg-transparent"
            >
              <Sparkles className="h-6 w-6 text-blue-600 animate-pulse" />
              <span>Powered by AI</span>
            </Badge>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl py-6 font-extrabold text-slate-900 text-center">
          Convert PDFs into{" "}
          <span className="relative inline-block">
            <span className="relative z-10 px-2 text-blue-700">Smart</span>
            <span
              className="absolute inset-0 bg-yellow-300/60 rounded-md -skew-y-1 -rotate-1"
              aria-hidden="true"
            ></span>
          </span>{" "}
          Summaries
        </h1>

        {/* Subheading */}
        <h2 className="text-lg sm:text-xl text-slate-600">
          Upload your PDF and get AI-generated summaries instantly
        </h2>

        {/* Call to Action Button */}
        <Button
          asChild
          className="sm:text-lg lg:text-xl px-8 sm:px-10 lg:px-12 py-6 sm:py-8 lg:mt-16 
          bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600
          hover:from-blue-700 hover:via-blue-800 hover:to-teal-700 text-white mt-6  
          rounded-full font-semibold text-base flex items-center justify-center gap-2
          shadow-lg transition-all duration-300 ease-in-out"
        >
          <Link href="/sign-in" className="flex items-center gap-2">
            <span>Try Summaizer.ai</span>
            <ArrowRight className="w-5 h-5 animate-pulse" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
