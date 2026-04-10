"use client";

import { Loader } from "lucide-react";
import { Suspense } from "react";
import CustomPlans from "../components/custom-plans";

function LoaderFallback() {
  return (
    <div className="flex justify-center items-center h-screen">
      <Loader className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );
}
export default function CustomPlansPage() {
  return (
    <Suspense fallback={LoaderFallback()}>
      <div className="container max-w-[1280px] mx-auto py-8">
        <main className="min-h-screen py-6">
          <div className="container mx-auto px-4">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold tracking-tight">
                Choose Your Custom Plan
              </h1>
              <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
                These are the plans customized just for you.
              </p>
            </div>

            <CustomPlans />
          </div>
        </main>
      </div>
    </Suspense>
  );
}
