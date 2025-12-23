import { ArrowRight } from "lucide-react";

export default function SiteEnding() {
  return (
    <footer className="relative bg-g overflow-hidden">
      {/* Background Gradient Blur */}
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
      </div>

      {/* CTA Section */}
      <div className="text-center py-20 px-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Ready to transform your PDFs into powerful summaries?
        </h2>
        <p className="text-gray-700 mb-8">
          Start using our AI-powered summarizer today — no credit card required!
        </p>
        <button className="inline-flex items-center gap-2 px-6 py-3 
          bg-blue-600 text-white rounded-md 
          hover:bg-teal-600 transition">
          Get Started <ArrowRight size={18} />
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 py-6 px-6 text-sm text-gray-600 flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
        <p>© {new Date().getFullYear()} YourCompany. All rights reserved.</p>
        <div className="mt-2 md:mt-0 flex gap-4">
          <a href="#" className="hover:text-blue-600 transition">Privacy</a>
          <a href="#" className="hover:text-blue-600 transition">Terms</a>
          <a href="#" className="hover:text-blue-600 transition">Contact</a>
        </div>
      </div>
    </footer>
  );
}
