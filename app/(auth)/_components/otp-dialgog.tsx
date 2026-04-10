"use client";

import type React from "react";
import { useState, useEffect, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { verifyUserPhoneOtp } from "@/app/api/user";
import { VerifyEmailOtp } from "@/app/api/auth";

interface OTPDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  phone: string;
  countryCode?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onVerificationSuccess?: (otp: string, data?: any) => void;
  onResendOTP?: () => void;
  onBackToSignup?: () => void;
  email?: string;
  verificationType?: string;
}

export function OTPDialog({
  open,
  onOpenChange,
  phone,
  countryCode,
  onVerificationSuccess,
  onResendOTP,
  onBackToSignup,
  email,
  verificationType,
}: OTPDialogProps) {
  const [otp, setOtp] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [timer, setTimer] = useState(59);
  const [error, setError] = useState("");

  // React Query mutations
  const { mutateAsync, isPending } = useMutation({
    mutationFn: ({ phone, otp }: { phone: string; otp: string }) =>
      verifyUserPhoneOtp(phone, otp),
    onSuccess: (data) => {
      setIsVerified(true);
      onVerificationSuccess?.(otp, data);

      // Auto-close dialog after verification success
      setTimeout(() => {
        onOpenChange(false);
      }, 2000);
    },
    onError: (error: Error) => {
      setError(error.message);
    },
  });
  const { mutateAsync: verfiyEmail, isPending: isVerifyingEmail } = useMutation(
    {
      mutationFn: ({ email, otp }: { email: string; otp: string }) =>
        VerifyEmailOtp({ email, otp }),
      onSuccess: (data) => {
        setIsVerified(true);
        onVerificationSuccess?.(otp, data);

        // Auto-close dialog after verification success
        setTimeout(() => {
          onOpenChange(false);
        }, 2000);
      },
      onError: (error: Error) => {
        setError(error.message);
      },
    }
  );

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (timer > 0 && open) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer, open]);

  // Reset state when dialog opens
  useEffect(() => {
    if (open) {
      setOtp("");
      setIsVerified(false);
      setTimer(59);
      setError("");
    }
  }, [open]);

  // Handle OTP change
  const handleOtpChange = useCallback((value: string) => {
    setOtp(value);
    setError("");

    // Auto-verify when OTP is complete
    if (value.length === 6) {
      handleVerify(value);
    }
  }, []);

  // Handle OTP verification
  const handleVerify = useCallback(
    (otpValue?: string) => {
      const otpToVerify = otpValue || otp;

      if (otpToVerify.length !== 6) {
        setError("Please enter all 6 digits");
        return;
      }
      // ✅ Add validation to catch undefined values
      if (!phone || phone === "undefined" || phone.trim() === "") {
        setError("Phone number is required");
        console.error("Phone validation failed:", { phone, countryCode });
        return;
      }

      setError("");

      if (verificationType === "email") {
        verfiyEmail({
          email: email as string,
          otp: otpToVerify,
        });
        return;
      } else {
        mutateAsync({
          phone: countryCode ? `${countryCode}${phone}` : phone,
          otp: otpToVerify,
        });
      }
    },
    [otp, phone, countryCode, mutateAsync]
  );

  // Handle resend OTP
  const handleResend = useCallback(() => {
    onResendOTP?.();
    setOtp("");
  }, [phone, countryCode]);

  // Dialog close handler
  const handleClose = useCallback(() => {
    onOpenChange(false);
    setIsVerified(false);
  }, [onOpenChange]);

  // Back to signup handler
  const handleBackToSignup = useCallback(() => {
    onBackToSignup?.();
    onOpenChange(false);
  }, [onBackToSignup, onOpenChange]);

  // Timer formatter
  const formatTimer = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }, []);

  // Phone masking
  const maskedPhone = phone
    ? `${countryCode} ${phone.slice(0, 3)}****${phone.slice(-2)}`
    : `${countryCode} ***-***-**`;

  const canResend = timer === 0 && isPending;

  // Success state
  if (isVerified) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center space-y-4 py-4">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Verified!</h2>
              <p className="text-gray-600">
                Your phone number has been successfully verified.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className="sm:max-w-md"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="flex items-center gap-2">
            <button
              onClick={handleBackToSignup}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              disabled={isPending}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <DialogTitle className="text-2xl font-bold">
              Verify your phone
            </DialogTitle>
          </div>
          <DialogDescription className="text-gray-600">
            We&apos;ve sent a 6-digit code to {maskedPhone}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-4">
            {/* OTP Input using shadcn/ui InputOTP */}
            <div className="flex justify-center">
              <InputOTP
                maxLength={6}
                inputMode="numeric"
                value={otp}
                onChange={handleOtpChange}
                disabled={isPending}
              >
                <InputOTPGroup className="gap-3">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <InputOTPSlot
                      key={index}
                      className="size-12 border rounded-md"
                      index={index}
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-sm text-red-500 text-center" role="alert">
                {error}
              </p>
            )}

            {/* Manual Verify Button (optional - since auto-verify is enabled) */}
            {otp.length === 6 && !isPending && (
              <Button
                onClick={() => handleVerify()}
                className="w-full  bg-blue-600 hover:bg-blue-700 transition-colors"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify"
                )}
              </Button>
            )}

            {/* Loading state when verifying automatically */}
            {isPending && (
              <div className="flex items-center justify-center py-2">
                <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                <span className="ml-2 text-sm text-gray-600">Verifying...</span>
              </div>
            )}
          </div>

          {/* Action Links */}
          <div className="text-center space-y-4">
            <div className="text-sm text-gray-600">
              {canResend ? (
                <button
                  onClick={handleResend}
                  disabled={isPending || isVerifyingEmail}
                  className="text-blue-600 hover:text-blue-800 hover:underline font-medium transition-colors disabled:opacity-50"
                >
                  Resend OTP
                </button>
              ) : (
                <span>Resend code in {formatTimer(timer)}</span>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
