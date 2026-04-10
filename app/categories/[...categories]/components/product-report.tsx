"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { useUserSessionStore } from "@/store/user-session";

export default function ReportUserDialog({ userId }: { userId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const { user, accessToken } = useUserSessionStore((s) => s);

  const reportReasons = [
    { value: "spam", label: "Spam or unwanted content" },
    { value: "harassment", label: "Harassment or bullying" },
    { value: "inappropriate", label: "Inappropriate content" },
    { value: "impersonation", label: "Impersonation" },
    { value: "violence", label: "Violence or threats" },
    { value: "other", label: "Other" },
  ];

  const handleSubmit = async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/report-user`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          reported: userId,
          reportedBy: user?._id,
          reportedType: "user",
          reportReason: selectedReason,
        }),
      }
    );

    if (response.ok) {
      toast.success("Report submitted successfully.");
      setIsSubmitted(true);
      handleClose();
    } else {
      toast.error("Failed to submit report. Please try again later.");
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    // Reset form after dialog closes
    setTimeout(() => {
      setIsSubmitted(false);
      setSelectedReason("");
      setAdditionalDetails("");
    }, 300);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(value) => {
        if (!user) return toast.error("Please Login to report");
        setIsOpen(value);
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-[#FF9800] text-sm -ml-2"
        >
          Report this user here
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                Report User
              </DialogTitle>
              <DialogDescription>
                Help us keep our community safe by reporting users who violate
                our guidelines.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">
                  Reason for reporting
                </Label>
                <RadioGroup
                  value={selectedReason}
                  onValueChange={setSelectedReason}
                  className="mt-2"
                >
                  {reportReasons.map((reason) => (
                    <div
                      key={reason.value}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem value={reason.value} id={reason.value} />
                      <Label
                        htmlFor={reason.value}
                        className="text-sm font-normal"
                      >
                        {reason.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
              <div>
                <Label htmlFor="details" className="text-sm font-medium">
                  Additional details (optional)
                </Label>
                <Textarea
                  id="details"
                  placeholder="Please provide any additional context that might help us review this report..."
                  value={additionalDetails}
                  onChange={(e) => setAdditionalDetails(e.target.value)}
                  className="mt-2"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!selectedReason}
                className="bg-red-600 hover:bg-red-700"
              >
                Submit Report
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Report Submitted
              </DialogTitle>
            </DialogHeader>
            <div className="py-6 text-center">
              <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Thank you for your report
              </h3>
              <p className="text-sm text-gray-600">
                This user will be reviewed by our team. We take all reports
                seriously and will investigate this matter promptly.
              </p>
            </div>
            <DialogFooter>
              <Button onClick={handleClose} className="w-full">
                Close
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
