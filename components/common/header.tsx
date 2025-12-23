import Link from "next/link";
import React from "react";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import NavLink from "./nav-link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import PlanBadge from "./plan-Badge";

export default function Header() {
  const isLoggedIn = true;

  return (
    <nav
      className="container flex items-center 
      justify-between py-4 text-lg mx-auto px-2 lg:px-8"
    >
      {/* Left: Logo */}
      <div className="flex lg:flex-1">
        <NavLink href="/" className="flex items-center gap-1 lg:gap-2 shrink-0">
          <FileText
            className="my-1 w-5 h-5 lg:w-8 lg:h-8 text-gray-900
              hover:rotate-12 transform transition ease-in-out duration-200"
          />
          <span className="font-extrabold lg:text-xl text-gray-900">
            Summarizer.ai
          </span>
        </NavLink>
      </div>

      {/* Center: Main Links */}
      <div className="flex lg:justify-center gap-4 lg:gap-12 lg:items-center">
        <NavLink href="/#pricing">Pricing</NavLink>
        <SignedIn><NavLink href="/dashboard">Your Summaries</NavLink>
</SignedIn>
      </div>

      {/* Right: Auth Actions */}
      <div className="flex lg:justify-end lg:flex-1">
        <SignedIn>
          <div className="flex gap-2 items-center">
            <NavLink href="/upload">Upload a PDF</NavLink>
    <PlanBadge/>
                        <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </SignedIn>
        <SignedOut>
          <div>
            <NavLink href="/sign-in">Sign In</NavLink>
          </div>
        </SignedOut>
      </div>
    </nav>
  );
}
