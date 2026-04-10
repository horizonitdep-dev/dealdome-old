"use client";

import Image from "next/image";
import auth_banner from "@/public/auth-banner.jpg";
import { SignupScreen } from "../_components/signup-form";

export default function LoginPage() {
  return (
    <div className="max-w-[1280px] mx-auto flex w-full items-center justify-around p-4">
      <div className="w-full max-w-md">
        <SignupScreen />
      </div>
      {/* <div className="my-space-2 rounded-md relative hidden lg:block"> */}
      <Image
        src={auth_banner}
        alt="Image"
        className="h-full rounded-lg w-full max-w-[600px] object-cover hidden lg:block"
      />
      {/* </div> */}
    </div>
  );
}
