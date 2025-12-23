"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { NavigationControls } from "./navigation-control";

type Section = {
  title: string;
  points: string[];
};

// --- Fixed Parser ---
const parseSections = (summary: string): Section[] => {
  const rawSections = summary
    .split("\n\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const sections: Section[] = [];
  let lastSection: Section | null = null;

  rawSections.forEach((block) => {
    const [titleLine, ...rest] = block.split("\n");
    const cleanTitle = titleLine.startsWith("#")
      ? titleLine.substring(1).trim()
      : titleLine.trim();

    const points: string[] = [];
    let currentPoint = "";

    rest.forEach((line) => {
      const trimmedLine = line.trim();

      if (trimmedLine.startsWith("•")) {
        if (currentPoint) points.push(currentPoint.trim());
        currentPoint = trimmedLine;
      } else if (trimmedLine) {
        if (currentPoint) currentPoint += " " + trimmedLine;
        else currentPoint = trimmedLine;
      }
    });

    if (currentPoint) points.push(currentPoint.trim());

    if (cleanTitle.startsWith("•")) {
      if (lastSection) {
        lastSection.points.push(cleanTitle, ...points);
      }
    } else {
      const section: Section = {
        title: cleanTitle,
        points: points.filter(
          (p) => p && !p.startsWith("#") && !p.startsWith("[Choose")
        ),
      };
      sections.push(section);
      lastSection = section;
    }
  });

  return sections;
};

// ########################################################################

export function SummaryViewer({ summary }: { summary: string }) {
  const [currentSection, setCurrentSection] = useState(0);

  const sections = parseSections(summary);
  const section = sections[currentSection];

  const handleNext = () =>
    setCurrentSection((prev) => Math.min(prev + 1, sections.length - 1));
  const handlePrev = () =>
    setCurrentSection((prev) => Math.max(prev - 1, 0));

  return (
    <Card className="max-w-2xl mx-auto h-[500px] flex flex-col border border-blue-200 shadow-lg rounded-2xl">
      {/* Title */}
      <CardHeader className="bg-gradient-to-r from-blue-500 via-teal-500 to-yellow-400 rounded-t-2xl p-6">
        <CardTitle className="text-2xl font-bold text-center text-white drop-shadow-md">
          {section.title}
        </CardTitle>
      </CardHeader>

      {/* Content */}
      <CardContent className="flex-1 overflow-y-auto space-y-3 p-6">
        {section.points.length > 0 ? (
          <div className="space-y-3">
            {section.points.map((pt, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-blue-50 via-white to-yellow-50 border border-blue-100 shadow-sm p-4 rounded-xl text-gray-800 hover:shadow-md transition"
              >
                {pt}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">No points available</p>
        )}
      </CardContent>

      {/* Nav Controls pinned at bottom */}
      <div className="p-3 border-t border-blue-100 bg-gray-50/70 backdrop-blur-sm rounded-b-2xl">
        <NavigationControls
          currentSection={currentSection}
          totalSections={sections.length}
          onPrevious={handlePrev}
          onNext={handleNext}
          onSectionSelect={setCurrentSection}
        />
      </div>
    </Card>
  );
}
