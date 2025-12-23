import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function NavigationControls({
  currentSection,
  totalSections,
  onPrevious,
  onNext,
  onSectionSelect,
}: {
  currentSection: number;
  totalSections: number;
  onPrevious: () => void;
  onNext: () => void;
  onSectionSelect: (index: number) => void;
}) {
  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-sm border-t border-blue-500/10">
      <div className="flex justify-between items-center">
        {/* Previous Button */}
        <Button
          variant="ghost"
          size="icon"
          disabled={currentSection === 0}
          onClick={onPrevious}
          className={cn(
            "rounded-full w-12 h-12 transition-all duration-200 border border-blue-500/20 shadow-md",
            "bg-gradient-to-br from-blue-500 via-teal-500 to-yellow-400 hover:scale-105 hover:shadow-lg hover:border-blue-500/40",
            currentSection === 0 &&
              "opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none"
          )}
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </Button>

        {/* Section Dots */}
        <div className="flex gap-2">
          {Array.from({ length: totalSections }).map((_, index) => (
            <button
              key={index}
              onClick={() => onSectionSelect(index)}
              className={cn(
                "w-3 h-3 rounded-full transition-all duration-300",
                currentSection === index
                  ? "bg-gradient-to-r from-blue-500 via-teal-500 to-yellow-400 scale-110 shadow-md"
                  : "bg-blue-500/20 hover:bg-blue-500/40"
              )}
            />
          ))}
        </div>

        {/* Next Button */}
        <Button
          variant="ghost"
          size="icon"
          disabled={currentSection === totalSections - 1}
          onClick={onNext}
          className={cn(
            "rounded-full w-12 h-12 transition-all duration-200 border border-blue-500/20 shadow-md",
            "bg-gradient-to-br from-blue-500 via-teal-500 to-yellow-400 hover:scale-105 hover:shadow-lg hover:border-blue-500/40",
            currentSection === totalSections - 1 &&
              "opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none"
          )}
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </Button>
      </div>
    </div>
  );
}
