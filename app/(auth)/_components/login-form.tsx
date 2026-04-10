"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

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
import { Separator } from "@/components/ui/separator";
import { Eye, EyeOff, Mail, Lock, Loader } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { Login, SocialLogin } from "@/app/api/auth";
import useFcmToken from "@/hooks/use-fcm-token";
import { useUserSessionStore } from "@/store/user-session";
import { useRouter } from "nextjs-toploader/app";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { setCookies } from "@/actions/cookies.action";
import { GoogleLoginButton } from "@/app/(auth)/_components/google";
import { SocialLoginPayload } from "@/interfaces/auth";
import { FirebaseAppleButton } from "@/app/(auth)/_components/apple";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import { LocalStorageService } from "@/services/local-storage";

/* ---------------------  validation schema (zod) -------------------- */

const emailOrPhoneRegex = /(^\S+@\S+\.\S+$)|(^\+?[\d\s()-]{10,15}$)/;

const LoginSchema = z.object({
  emailOrPhone: z.string().trim().regex(emailOrPhoneRegex, {
    message: "Please enter a valid email or phone number",
  }),
  password: z.string().min(1, { message: "Password is required" }),
});

type LoginForm = z.infer<typeof LoginSchema>;

/* ----------------------------- component --------------------------- */

export function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const { setSession } = useUserSessionStore((s) => s);
  const router = useRouter();
  const { token } = useFcmToken();
  const redirectUrl = useSearchParams().get("redirectUrl");

  /* ---------- react-hook-form ---------- */
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(LoginSchema),
  });

  /* ---------- react-query email pass mutation ---------- */
  const { mutateAsync: loginMutation, isPending } = useMutation({
    mutationFn: ({
      email,
      password,
      deviceKey,
    }: {
      email: string;
      password: string;
      deviceKey: string;
    }) => Login(email, password, deviceKey),
    onSuccess: ({ data }) => {
      setSession(data);
      setCookies(data.accessToken);
      router.push(redirectUrl ?? "/");
      LocalStorageService.set("dealdome_access_token", data.accessToken);
    },
  });

  const onSubmit: SubmitHandler<LoginForm> = async (data) => {
    await loginMutation({
      email: data.emailOrPhone,
      password: data.password,
      deviceKey: token as string,
    });
  };

  /* ------------------  React-Query social login mutation  ------------------ */
  const { mutateAsync: HandleSocialLogin, isPending: isSocialPending } =
    useMutation({
      mutationFn: (p: SocialLoginPayload) => SocialLogin(p),
      onSuccess: ({ data }) => {
        setSession(data);
        setCookies(data.accessToken);
        router.push(redirectUrl ?? "/");
        LocalStorageService.set("dealdome_access_token", data.accessToken);
      },
      onError: (err) => console.error("Google login failed:", err),
    });

  return (
    <Card className="w-full border-0">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
        <CardDescription className="text-gray-600">
          Login to your account to continue
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* ------------------ form ------------------ */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* email / phone */}
          <div className="space-y-2">
            <Label htmlFor="emailOrPhone">Email</Label>
            <div className="relative">
              <Mail className="absolute z-10 left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="emailOrPhone"
                placeholder="Enter your email or phone"
                className={`pl-10 h-10 ${
                  errors.emailOrPhone ? "border-red-500" : ""
                }`}
                {...register("emailOrPhone")}
              />
            </div>
            {errors.emailOrPhone && (
              <p className="text-sm text-red-500">
                {errors.emailOrPhone.message}
              </p>
            )}
          </div>

          {/* password */}
          <div className="space-y-2 relative">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute z-10 left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className={`pl-10 h-10 ${
                  errors.password ? "border-red-500" : ""
                }`}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-3 text-gray-400 cursor-pointer hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* forgot link */}
          <div className="flex items-end justify-end">
            <Link
              href="/forgot-password"
              className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* submit */}
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={isPending}
          >
            {isPending ? <Loader className="animate-spin" /> : "Sign in"}
          </Button>
        </form>
        {/* -------------- social logins -------------- */}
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
            disabled={isPending || isSocialPending}
            onSuccess={(data) => {
              if (!data.email) return;
              const payload: SocialLoginPayload = {
                countryCode: "+971",
                deviceKey: token,
                email: data.email,
                firstName: data.displayName as string,
                lastName: data.displayName as string,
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
            oneTapAutoSelect={false}
            disabled={isPending || isSocialPending}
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
            enableOneTap={false}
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

        {/* -------------- sign-up link -------------- */}
        <div className="text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
          >
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
