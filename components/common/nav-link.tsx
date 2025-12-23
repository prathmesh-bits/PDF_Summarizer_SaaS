"use client";

import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function NavLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();

  const isActive = href === "/" ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={clsx(
        "relative text-sm transition-colors duration-200",
        "after:absolute after:left-1/2 after:bottom-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 after:-translate-x-1/2 after:origin-center",
        "hover:after:w-full hover:text-blue-500",
        isActive
          ? "text-blue-600 font-semibold after:w-full"
          : "text-gray-600 after:w-0",
        className
      )}
    >
      {children}
    </Link>
  );
}
