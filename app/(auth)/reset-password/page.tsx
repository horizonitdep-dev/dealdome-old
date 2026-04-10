"use client";
import React, { useState } from "react";
import { Mail, CheckCircle, Loader, MoveRight, MoveLeft } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { ForgotPassword } from "@/app/api/auth";

function ResetPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { mutateAsync, isPending } = useMutation({
    mutationFn: ForgotPassword,
    onSuccess: (data) => {
      toast.success(data.message || "Password reset link sent successfully");
      setIsSubmitted(true);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await mutateAsync(email);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-svh bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
          <div className="mb-4 flex justify-center">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Check your email
          </h2>
          <p className="text-gray-600 mb-4">
            We&apos;ve sent a password reset link to{" "}
            <span className="font-semibold">{email}</span>
          </p>
          <p className="text-sm text-gray-500 ">
            Didn&apos;t receive the email? Check your spam folder or{" "}
            <button onClick={() => setIsSubmitted(false)}>
              <Link
                className="text-primary-70 capitalize font-semibold underline"
                href="/reset-password"
              >
                try again.
              </Link>
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-200px)] bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Reset Password</h2>
          <p className="text-gray-600 mt-2">
            Enter your email address and we&apos;ll send you a link to reset
            your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email address
            </label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-xs placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div className="flex justify-between gap-3">
            <Link href={"/login"} className="w-full">
              <Button variant={"outline"} type="button" className="w-full">
                <MoveLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
            <button
              type="submit"
              disabled={isPending}
              className={`w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-xs text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                isPending ? "opacity-75 cursor-not-allowed" : ""
              }`}
            >
              {isPending ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Sending...
                </div>
              ) : (
                <div className="flex items-center">
                  Send Reset Link
                  {isPending ? (
                    <Loader className="animate-spin" size={18} />
                  ) : (
                    <MoveRight className="ml-2 h-4 w-4" />
                  )}
                </div>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
