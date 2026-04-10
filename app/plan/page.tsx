"use client";

import { Loader } from "lucide-react";
import PricingPlans from "./components/pricing-plans";
import { Suspense } from "react";

function LoaderFallback() {
  return (
    <div className="flex justify-center items-center h-screen">
      <Loader className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );
}
export default function PricingPlansPage() {
  return (
    <Suspense fallback={LoaderFallback()}>
      <div className="container max-w-[1280px] mx-auto py-6">
        <main className="py-6">
          <div className="container mx-auto px-4">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold tracking-tight">
                Choose Your Plan
              </h1>
              <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
                Select the perfect plan for your needs. Whether you&apos;re in
                real estate or automotive, we have options designed to help you
                succeed.
              </p>
            </div>

            <PricingPlans />
          </div>
        </main>
      </div>
    </Suspense>
  );
}
