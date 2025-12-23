import React from "react";
import { Pizza } from "lucide-react";

export default function DemoSection() {
  return (
    <section className="relative">
      <div className="py-12 lg:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 lg:pt-12">
        {/* Background Gradient Blur
        <div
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

        {/* Content */}
        <div className="flex flex-col items-center text-center space-y-4">
          <Pizza className="w-9 h-9 text-blue-600 bg-teal-100 rounded-lg" />
          <h3
            className="font-bold mx-auto text-3xl px-4 sm:px-6 max-w-2xl text-slate-900"
          >
            Look How{" "}
            <span className="text-blue-600">Name</span> transforms a PDF into
            smart and insightful summary reels
          </h3>
          <div className="flex justify-center items-center px-2 sm:px-4 lg:px-6"></div>
        </div>
      </div>
    </section>
  );
}
