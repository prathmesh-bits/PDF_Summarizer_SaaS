"use client";

import { Card } from "@/components/ui/card";
import Link from "next/link";
import DeleteButton from "./delete-button";
import { parse, format, parseISO } from "date-fns";

import { FileText } from "lucide-react";

// Date formatting helper

function formatDate(dateString: string | null | undefined) {
  if (!dateString) return "Unknown date";

  const parsed = new Date(dateString);
  if (isNaN(parsed.getTime())) return "Unknown date";

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Header component for the card
const SummaryHeader = ({
  fileUrl,
  title,
  createdAt,
}: {
  fileUrl: string;
  title: string | null;
  createdAt: string;
}) => {
  return (
    <div className="mb-2">
      <div className="flex items-center gap-2">
        {/* Gradient icon */}
        <FileText className="h-5 w-5 text-blue-500" />
        <h3 className="text-lg font-semibold text-gray-900 truncate">
          {title || "Untitled Summary"}
        </h3>
      </div>
      <p className="text-xs text-gray-500 pl-7">{createdAt}</p>
    </div>
  );
};

// Status badge component
const StatusBadge = ({ status }: { status: string }) => {
  let badgeClasses =
    "px-2 py-0.5 text-[10px] font-medium rounded-full capitalize ";

  switch (status?.toLowerCase()) {
    case "completed":
      badgeClasses +=
        "bg-gradient-to-r from-green-400 to-green-600 text-white shadow-sm";
      break;
    case "processing":
      badgeClasses +=
        "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-sm";
      break;
    case "failed":
      badgeClasses +=
        "bg-gradient-to-r from-red-400 to-red-600 text-white shadow-sm";
      break;
    default:
      badgeClasses += "bg-gray-100 text-gray-700";
  }

  return <span className={badgeClasses}>{status || "unknown"}</span>;
};

// Main card component
export default function SummaryCard({ summary }: { summary: any }) {
  return (
    <Card className="relative h-full border border-blue-200 bg-white shadow-sm hover:shadow-md transition">
      <div className="absolute top-2 right-2">
        <DeleteButton summaryId={summary.id} />
      </div>

      <Link
        href={`/summaries/${summary.id}`}
        className="block p-4 sm:p-6 hover:bg-gradient-to-br hover:from-blue-50 hover:via-teal-50 hover:to-yellow-50 rounded-xl transition"
      >
        <div className="flex flex-col gap-1">
          <SummaryHeader
            fileUrl={summary.original_file_url}
            title={summary.title}
            createdAt={summary.createdAt}
          />
          <div className="flex justify-between items-center mt-2 sm:mt-4">
            <StatusBadge status={summary.status} />
          </div>
        </div>

        <p className="text-gray-600 line-clamp-3 text-sm sm:text-base mt-3">
          {summary.summary_text}
        </p>
      </Link>
    </Card>
  );
}
