"use client";

import { CheckCircle, Clock, Eye, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { fetcher } from "@/helpers/swr";
import { LiveAD } from "@/types/ad";
import { cn, formatCurrency } from "@/lib/utils";
import { useRouter } from "nextjs-toploader/app";

interface AdDetails {
  statusCode: number;
  timestamp: string;
  data: LiveAD;
}
export default function AdCreationSuccess() {
  const { id } = useParams();
  const router = useRouter();

  const {
    data: adData,
    error,
    isLoading,
  } = useSWR<AdDetails>(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/ad/${id}`,
    fetcher
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading ad details...</p>
      </div>
    );
  }

  if (error || !adData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Failed to load ad data.</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Success Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Ad Successfully Submitted!
          </h1>
          <p className="text-lg text-gray-600">
            Your ad has been received and is now under review
          </p>
        </div>

        {/* Ad Details Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Ad Details
            </CardTitle>
            <CardDescription>
              Here&apos;s what you submitted for review
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500">Title</p>
                <p className="text-gray-900 capitalize">{adData.data.title}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Category</p>
                <p className="text-gray-900">{adData.data.category.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Price</p>
                <p className="text-gray-900 font-semibold">
                  {formatCurrency(adData.data.price)}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Ad ID</p>
                <p className="text-gray-900 font-mono text-sm">
                  {adData.data._id}
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Submitted</p>
              <p className="text-gray-900">{adData.data.createdAt}</p>
            </div>
          </CardContent>
        </Card>

        {/* Status Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Review Process
            </CardTitle>
            <CardDescription>
              Track your ad&apos;s approval status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Step 1 - Completed */}
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">Ad Submitted</h3>
                  <p className="text-sm text-gray-500">
                    Your ad has been successfully received
                  </p>
                  <p className="text-xs text-green-600 font-medium">
                    Completed
                  </p>
                </div>
              </div>

              {/* Step 2 - In Progress */}
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  {adData.data.status === "pending" ? (
                    <div className="h-6 w-6 rounded-full border-2 border-blue-500 bg-blue-50 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
                    </div>
                  ) : (
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">Under Review</h3>
                  <p className="text-sm text-gray-500">
                    Our team is reviewing your ad for approval
                  </p>
                  <p
                    className={cn(
                      "text-xs text-blue-600 font-medium",
                      adData.data.status === "pending" &&
                        "animate-pulse text-blue-600",
                      adData.data.status === "live" && "text-green-600"
                    )}
                  >
                    {adData.data.status === "live"
                      ? "Completed"
                      : " In Progress"}
                  </p>
                </div>
              </div>

              {/* Step 3 - Pending */}
              <div className="flex items-start gap-3">
                {adData.data.status === "pending" ? (
                  <div className="flex-shrink-0">
                    <div className="h-6 w-6 rounded-full border-2 border-gray-300 bg-gray-50"></div>
                  </div>
                ) : adData.data.status === "live" ? (
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                ) : (
                  <div className="h-6 w-6 rounded-full border-2 border-red-500 bg-blue-50 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="font-medium text-gray-500">Go Live</h3>
                  <p className="text-sm text-gray-500">
                    Your ad will be published once approved
                  </p>
                  <p
                    className={cn(
                      "text-xs text-gray-400 font-medium",
                      adData.data.status === "live" && "text-green-600",
                      adData.data.status === "rejected" && "text-red-600"
                    )}
                  >
                    {adData.data.status === "live"
                      ? "Completed"
                      : adData.data.status === "rejected"
                      ? "Rejected"
                      : "Pending"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* What's Next */}
        <Card>
          <CardHeader>
            <CardTitle>What Happens Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-500 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900">
                    Email Notification
                  </h4>
                  <p className="text-sm text-gray-600">
                    You&apos;ll receive an email once your ad is approved or if
                    any changes are needed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-green-500 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900">Review Time</h4>
                  <p className="text-sm text-gray-600">
                    Most ads are reviewed within 24-48 hours during business
                    days
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">
                Review Guidelines
              </h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Ads must comply with our community guidelines</li>
                <li>• All information should be accurate and complete</li>
                <li>• Images must be clear and relevant to the item</li>
                <li>• No prohibited items or services</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="outline"
            className="flex items-center gap-2 bg-transparent"
            onClick={() => router.push("/settings/my-ads")}
          >
            <Eye className="h-4 w-4" />
            View My Ads
          </Button>
          <Button
            onClick={() => router.push("/post-ad")}
            className="flex items-center gap-2"
          >
            Post Another Ad
          </Button>
        </div>

        {/* Contact Support */}
        <div className="text-center text-sm text-gray-500">
          <p>
            Questions about your ad?{" "}
            <a href="#" className="text-blue-600 hover:text-blue-800 underline">
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
