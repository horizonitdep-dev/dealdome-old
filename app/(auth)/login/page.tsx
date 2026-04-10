"use client";

import Image from "next/image";
import { LoginScreen } from "../_components/login-form";
import auth_banner from "@/public/auth-banner.jpg";

export default function LoginPage() {
  return (
    <div className="max-w-[1280px] mx-auto flex w-full items-center justify-around p-4">
      <div className="w-full max-w-md">
        <LoginScreen />
      </div>
      {/* <div className="my-space-2 rounded-md relative hidden lg:block"> */}
      <Image
        src={auth_banner}
        alt="Image"
        className="h-full rounded-lg w-full max-w-[500px] object-cover hidden lg:block"
      />
      {/* </div> */}
    </div>
  );
}
