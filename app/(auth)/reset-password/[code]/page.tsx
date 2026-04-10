"use client";

import type React from "react";

import { useState } from "react";
import { Eye, EyeOff, Loader } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generatePassword, getPasswordStrength } from "@/lib/utils";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { verifyResetToken } from "@/app/api/auth";

export default function VerifyResetToken() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const { code } = useParams();
  const strength = getPasswordStrength(password);
  const router = useRouter();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: () => verifyResetToken(code as string, password),
    onSuccess: () => {
      toast.success("Password reset successfully");
      router.push("/login");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await mutateAsync();
  };

  const handleSuggestPassword = () => {
    const strongPassword = generatePassword();
    setPassword(strongPassword);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>
            Enter your new password below to complete the reset process
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="code">Reset Code</Label>
            <Input
              id="code"
              type="text"
              value={code}
              disabled
              className="bg-gray-100"
            />
            <p className="text-xs text-gray-500">
              This code was sent to your email address
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">New Password</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSuggestPassword}
                className="text-xs h-7 bg-transparent"
              >
                Generate Password
              </Button>
            </div>

            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your new password"
                required
                minLength={8}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>

            {password && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Password Strength:</span>
                  <span
                    style={{ color: strength.color }}
                    className="font-medium"
                  >
                    {strength.label}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${strength.score}%`,
                      backgroundColor: strength.color,
                    }}
                  />
                </div>
              </div>
            )}

            <p className="text-xs text-gray-500">
              Password should be at least 8 characters with mixed case, numbers,
              and symbols
            </p>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isPending || password.length < 8}
            onClick={handleSubmit}
          >
            {isPending ? <Loader className="animate-spin" /> : "Reset Password"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
