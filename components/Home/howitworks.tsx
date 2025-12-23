import React, { ReactNode } from "react";
import {
  FileText,
  BrainCircuit,
  BookOpenText,
  CheckCircle
} from "lucide-react";

// Step type
type Step = {
  icon: ReactNode;
  label: string;
  description: string;
};

// Steps data with icons and background wrappers
const steps: Step[] = [
  {
    icon: (
      <div className="bg-blue-100/40 rounded-full p-4">
        <FileText size={64} strokeWidth={1.5} className="text-blue-600" />
      </div>
    ),
    label: "Upload PDF",
    description: "Choose any PDF document you'd like to summarize."
  },
  {
    icon: (
      <div className="bg-teal-100/50 rounded-full p-4">
        <BrainCircuit size={64} strokeWidth={1.5} className="text-teal-600" />
      </div>
    ),
    label: "AI Analysis",
    description: "Our system processes your file using advanced AI."
  },
  {
    icon: (
      <div className="bg-yellow-100/60 rounded-full p-4">
        <BookOpenText size={64} strokeWidth={1.5} className="text-yellow-600" />
      </div>
    ),
    label: "Get Summary",
    description: "Receive a clean, concise summary of your document."
  },
  {
    icon: (
      <div className="bg-blue-100/40 rounded-full p-4">
        <CheckCircle size={64} strokeWidth={1.5} className="text-blue-700" />
      </div>
    ),
    label: "Save & Share",
    description: "Download or share your summary instantly."
  }
];

export default function HowItWorks() {
  return (
    <section className="relative  overflow-hidden">
      <div className="py-12 lg:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 lg:pt-12">

        {/* Gradient background (unchanged) */}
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

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="font-bold text-xl uppercase mb-4 text-blue-600">
            How it works
          </h2>
          <h3 className="font-bold text-3xl max-w-2xl mx-auto text-slate-900">
            Transform any PDF into a concise summary by following simple steps
          </h3>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center space-y-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition 
              border border-slate-100"
            >
              <div className="flex justify-center">{step.icon}</div>
              <h4 className="font-semibold text-lg text-slate-800">{step.label}</h4>
              <p className="text-sm text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
