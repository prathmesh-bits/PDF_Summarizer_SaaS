import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import SummaryCard from "@/components/summaries/summary-card";
import { getSummaries } from "@/lib/summaries";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { hasReachUploadLimit } from "@/lib/user";

export default async function DashboardPage() {
  const user = await currentUser();
  const userId = user?.id;

  if (!userId) {
    return redirect("/sign-in");
  }

  const summaries = await getSummaries(userId);

  const { hasReachUploadLimit: reachedLimit, uploadLimit } =
    await hasReachUploadLimit(userId);

  return (
    <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-screen">
      {/* Background gradient blob */}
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

      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-700">Your Summaries</h1>
            <p className="text-sm text-gray-600">
              Transform your PDFs into concise, actionable insights
            </p>
          </div>
          <Button
            asChild
            className="bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600
                       hover:from-blue-700 hover:via-blue-800 hover:to-teal-700 
                       text-white shadow-sm"
            disabled={reachedLimit}
          >
            <Link href="/upload" className="flex items-center">
              <Plus className="mr-2 h-5 w-5" /> New Summary
            </Link>
          </Button>
        </div>

        {/* Upload limit message */}
        {reachedLimit && (
          <div className="mb-8 rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
            <p>
              You’ve reached the limit of {uploadLimit} uploads on your current
              plan.
            </p>
            <Link
              href="/#pricing"
              className="font-medium underline underline-offset-4"
            >
              Click here to upgrade to Pro
            </Link>{" "}
            for unlimited uploads.
          </div>
        )}

        {/* If no summaries */}
        {summaries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg text-gray-600 mb-4">
              No summaries yet — start by adding one!
            </p>
            <Button
              asChild
              className="bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600
                         hover:from-blue-700 hover:via-blue-800 hover:to-teal-700 
                         text-white shadow-sm"
              disabled={reachedLimit}
            >
              <Link href="/upload" className="flex items-center">
                <Plus className="mr-2 h-5 w-5" /> Create New Summary
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {summaries.map((summary) => (
              <SummaryCard key={summary.id} summary={summary} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
