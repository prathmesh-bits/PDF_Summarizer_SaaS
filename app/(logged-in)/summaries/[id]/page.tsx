import SummaryInfo from "@/components/summaries/summaries-info";
import SummaryHeader from "@/components/summaries/summary-header";
import { getSummaryById } from "@/lib/summaries";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { SummaryViewer } from "@/components/summaries/summary-viewer";

export default async function SummaryDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const summary = await getSummaryById(id);

  if (!summary) {
    return notFound();
  }

  // ✅ Reading time calculation (avg 200 words/minute)
  const words = summary.summary_text ? summary.summary_text.split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(words / 200));

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 relative">
      {/* Background blob */}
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

      {/* Header */}
      <SummaryHeader
        id={summary.id}
        title={summary.title}
        createdAt={summary.createdAt}
        status={summary.status}
      />

      {/* Info box */}
      <div className="mt-6 bg-white shadow-lg rounded-xl p-6 space-y-4">
        {/* Reading time */}
        <div className="flex items-center text-sm text-gray-500">
          <Clock className="w-4 h-4 mr-2 text-blue-600" />
          {readTime} min read
        </div>

        <SummaryViewer summary={summary.summary_text} />
      </div>
    </section>
  );
}
