import React from "react";
import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";

import UploadHeader from "@/components/upload/upload-header";
import UploadForm from "@/components/upload/upload-form";
import { hasReachUploadLimit } from "@/lib/user";

export default async function UploadPDFSection() {
  const user = await currentUser();

  if (!user?.id) {
    redirect("/sign-in");
  }

  const userId = user.id;

  // ✅ Destructure the return value properly
  const { hasReachUploadLimit: reachedLimit, uploadLimit } =
    await hasReachUploadLimit(userId);

  if (reachedLimit) {
    // Optionally pass a query param so dashboard can show "limit reached" message
    redirect("/dashboard?limit_reached=1");
  }

  return (
    <section className="relative flex items-center justify-center text-center py-16 px-4 sm:px-6 lg:px-8">
      {/* Background */}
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

      <div className="flex flex-col items-center max-w-2xl">
        <UploadHeader />
        <UploadForm />
        <p className="mt-4 text-sm text-gray-500">
          You can upload up to{" "}
          <span className="font-semibold text-rose-600">{uploadLimit}</span>{" "}
          files with your current plan.
        </p>
      </div>
    </section>
  );
}
