"use client";

import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import DeleteButton from "@/components/summaries/delete-button";

interface SummaryHeaderProps {
  id: string;
  title?: string;
  createdAt: string;
  status: string;
}

export default function SummaryHeader({
  id,
  title,
  createdAt,
  status,
}: SummaryHeaderProps) {
  return (
    <>
      {/* Back link + delete */}
      <div className="mb-6 flex items-center justify-between">
        <Button
          variant="ghost"
          asChild
          className="hover:bg-gradient-to-r hover:from-blue-50 hover:via-teal-50 hover:to-yellow-50 rounded-lg"
        >
          <Link href="/dashboard" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4 text-blue-600" />
            <span className="font-medium text-gray-700">Back to Dashboard</span>
          </Link>
        </Button>
        <DeleteButton summaryId={id} />
      </div>

      {/* Title */}
      <div className="flex items-center gap-3 mb-2">
        {/* Icon with theme color */}
        <FileText className="h-6 w-6 text-blue-500" />
        <h1 className="text-2xl font-bold text-gray-900">
          {title || "Untitled Summary"}
        </h1>
      </div>
     

      {/* Divider */}
      <hr className="my-6 border-t border-blue-200" />
    </>
  );
}
