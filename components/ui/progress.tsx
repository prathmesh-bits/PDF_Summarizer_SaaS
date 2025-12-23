"use client";

import * as React from "react";

export function Progress({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  return (
    <div className={`h-2 w-full bg-gray-200 rounded-full ${className}`}>
      <div
        className="h-2 bg-red-500 rounded-full transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
