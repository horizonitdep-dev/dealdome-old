/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Eye, EyeOff, User, Mail, Lock, Loader, PhoneIcon } from "lucide-react";
import { getPasswordStrength } from "@/lib/utils";
import { useRouter } from "nextjs-toploader/app";
import { SignUp, SocialLogin } from "@/app/api/auth";
import Link from "next/link";
import useFcmToken from "@/hooks/use-fcm-token";
import { toast } from "sonner";
import { sendPhoneOtp } from "@/app/api/user";
import { FcGoogle } from "react-icons/fc";
import { FirebaseAppleButton } from "@/app/(auth)/_components/apple";
import { GoogleLoginButton } from "@/app/(auth)/_components/google";
import { SocialLoginPayload } from "@/interfaces/auth";
import { useUserSessionStore } from "@/store/user-session";
import { setCookies } from "@/actions/cookies.action";
import { FaApple } from "react-icons/fa";
import { SignupForm, SignupSchema } from "@/schema/signup-schema";
import { countryCodes } from "@/constants/country-codes";
import { OTPDialog } from "./otp-dialgog";
import { LocalStorageService } from "@/services/local-storage";

export function SignupScreen() {
  const router = useRouter();
  const { setSession } = useUserSessionStore((s) => s);
  const [isOTPDialogOpen, setIsOTPDialogOpen] = useState(false);
  const { token } = useFcmToken();
  const [showPwd, setShowPwd] = useState(false);
  const [showCPwd, setShowCPwd] = useState(false);

  /* --------------------  react-hook-form  -------------------- */
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(SignupSchema),
    defaultValues: {
      countryCode: "+971",
      agreeToTerms: false,
    },
  });

  /* update strength on password change */
  const passwordValue = watch("password");
  const strength = getPasswordStrength(passwordValue);

  const Phone = watch("phoneNo");
  const CountryCode = watch("countryCode");

  /* --------------------  react-query mutation  -------------------- */
  const { mutateAsync: signup, isPending: isSigningUp } = useMutation({
    mutationFn: async (payload: SignupForm) => {
      // Transform data for API - combine names and remove client-only fields
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { confirmPassword, agreeToTerms, ...rest } = payload;
      const apiPayload = {
        ...rest,
        name: `${payload.firstName} ${payload.lastName}`.trim(),
        phoneNo: `${payload.countryCode}${payload.phoneNo}`.trim(),
        phoneVerified: false,
        deviceKey: token,
      };
      return await SignUp(apiPayload);
    },
    onSuccess: (data, variables) => {
      toast.success("Account created successfully. Please verify OTP.");
      if (!variables.phoneNo || !variables.countryCode) {
        return router.push("/login");
      }
      sendOtpOnPhone(`${variables.countryCode}${variables.phoneNo}`);
      LocalStorageService.set("dealdome_access_token", data.accessToken);
    },
  });

  const { mutateAsync: sendOtpOnPhone, isPending: isSendingOtp } = useMutation({
    mutationFn: sendPhoneOtp,
    onSuccess: () => {
      setIsOTPDialogOpen(true);
      toast.success("OTP sent to your phone");
    },
  });

  /* --------------------  submit handler  -------------------- */
  const onSubmit = async (data: SignupForm) => {
    await signup(data);
  };

  /* ------------------  React-Query social login mutation  ------------------ */
  const { mutateAsync: HandleSocialLogin, isPending: isSocialPending } =
    useMutation({
      mutationFn: (p: SocialLoginPayload) => SocialLogin(p),
      onSuccess: ({ data }) => {
        setSession(data);
        setCookies(data.accessToken);
        router.push("/");
        LocalStorageService.set("dealdome_access_token", data.accessToken);
      },
      onError: (err) => console.error("Google login failed:", err),
    });

  /* --------------------  render  -------------------- */
  return (
    <Card className="w-full shadow-lg border-0">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold">
          Create your account
        </CardTitle>
        <CardDescription className="text-gray-600">
          Sign up to get started with your account
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* first name & last name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 z-10 h-4 w-4 text-gray-400" />
                <Input
                  id="firstName"
                  placeholder="First name"
                  className={`pl-10 h-10 ${errors.firstName ? "border-red-500" : ""}`}
                  {...register("firstName")}
                />
              </div>
              {errors.firstName && (
                <p className="text-sm text-red-500">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 z-10 h-4 w-4 text-gray-400" />
                <Input
                  id="lastName"
                  placeholder="Last name"
                  className={`pl-10 h-10 ${errors.lastName ? "border-red-500" : ""}`}
                  {...register("lastName")}
                />
              </div>
              {errors.lastName && (
                <p className="text-sm text-red-500">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute z-10 left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className={`pl-10 h-10 ${errors.email ? "border-red-500" : ""}`}
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* phone + country code */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <div className="flex gap-2">
              <Controller
                control={control}
                name="countryCode"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-fit h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countryCodes.map((c) => (
                        <SelectItem key={c.code} value={c.code}>
                          <span className="flex items-center gap-2">
                            {c.flag} {c.code}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />

              <div className="relative flex-1">
                <PhoneIcon className="absolute left-3 top-3 z-10 h-4 w-4 text-gray-400" />
                <Input
                  id="phone"
                  placeholder="Enter phone number"
                  className={`pl-10 h-10 ${errors.phoneNo ? "border-red-500" : ""}`}
                  {...register("phoneNo")}
                />
              </div>
            </div>
            {errors.phoneNo && (
              <p className="text-sm text-red-500">{errors.phoneNo.message}</p>
            )}
          </div>

          {/* password */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute z-10 left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="password"
                type={showPwd ? "text" : "password"}
                placeholder="Create a password"
                autoComplete="new-password"
                className={`pl-10 h-10 ${
                  errors.password ? "border-red-500" : ""
                }`}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showPwd ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {passwordValue && (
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

            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* confirm password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute z-10 left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                autoComplete="new-password"
                id="confirmPassword"
                type={showCPwd ? "text" : "password"}
                placeholder="Confirm your password"
                className={`pl-10 h-10 ${
                  errors.confirmPassword ? "border-red-500" : ""
                }`}
                {...register("confirmPassword")}
              />
              <button
                type="button"
                onClick={() => setShowCPwd((s) => !s)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showCPwd ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* terms */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Controller
                control={control}
                name="agreeToTerms"
                render={({ field }) => (
                  <Checkbox
                    id="agreeToTerms"
                    className="mt-1 size-6"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
              <Label
                htmlFor="agreeToTerms"
                className="text-xs text-gray-600 leading-5"
              >
                I agree to the{" "}
                <Link href={"/terms"} className="text-blue-600 hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href={"/privacy-policy"}
                  className="text-blue-600 hover:underline"
                >
                  Privacy Policy
                </Link>
              </Label>
            </div>
            {errors.agreeToTerms && (
              <p className="text-sm text-red-500">
                {errors.agreeToTerms.message}
              </p>
            )}
          </div>

          {/* submit */}
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={isSigningUp || isSocialPending || isSendingOtp}
          >
            {(isSigningUp || isSocialPending || isSendingOtp) && (
              <Loader className="animate-spin" />
            )}
            {isSigningUp
              ? "Signing up..."
              : isSendingOtp
                ? "Sending OTP..."
                : "Sign up"}
          </Button>
        </form>

        {/* separator */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-gray-500">
              or continue with
            </span>
          </div>
        </div>

        {/* ---------------social logins--------------- */}
        <div className="space-y-3">
          <FirebaseAppleButton
            disabled={isSigningUp || isSocialPending || isSendingOtp}
            onSuccess={(data) => {
              if (!data.email) return;
              const payload: SocialLoginPayload = {
                countryCode: "+971",
                deviceKey: token,
                email: data.email,
                firstName: data.displayName as string,
                lastName: "  ",
                socialType: "apple",
                verifyEmail: true,
              };
              HandleSocialLogin(payload);
            }}
            className="w-[400px]"
            buttonTheme="light"
            text="continue_with"
            render={({ onClick, disabled, isLoading }) => (
              <Button
                variant={"ghost"}
                className="w-full border border-gray-300 hover:border-gray-400 h-11 font-semibold"
                onClick={onClick}
                disabled={disabled}
              >
                <FaApple />
                {isLoading ? (
                  <Loader className="animate-spin" />
                ) : (
                  "Continue with Apple"
                )}
              </Button>
            )}
          />
          <GoogleLoginButton
            disabled={isSigningUp || isSocialPending || isSendingOtp}
            onSuccess={(data) => {
              const payload: SocialLoginPayload = {
                countryCode: "+971",
                deviceKey: token,
                email: data.email,
                firstName: data.firstName,
                lastName: data.lastName || data.firstName,
                socialType: "google",
                verifyEmail: true,
              };
              HandleSocialLogin(payload);
            }}
            onError={(error) => toast.error(error)}
            className="w-[400px]"
            enableOneTap={true}
            render={({ onClick, disabled, isLoading }) => (
              <Button
                variant="ghost"
                className="w-full border border-gray-300 hover:border-gray-400 h-11 font-semibold"
                onClick={onClick}
                disabled={disabled}
              >
                <FcGoogle />
                {isLoading ? (
                  <Loader className="animate-spin" />
                ) : (
                  "Continue with Google"
                )}
              </Button>
            )}
          />
        </div>

        {/* login link */}
        <div className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <button
            onClick={() => router.push("/login")}
            className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
          >
            Log in
          </button>
        </div>

        {Phone && (
          <OTPDialog
            open={isOTPDialogOpen}
            onOpenChange={setIsOTPDialogOpen}
            phone={Phone}
            countryCode={CountryCode}
            onVerificationSuccess={() => router.push("/")}
            onResendOTP={() => sendOtpOnPhone(`${CountryCode}${Phone}`)}
            onBackToSignup={() => setIsOTPDialogOpen(false)}
          />
        )}
      </CardContent>
    </Card>
  );
}
