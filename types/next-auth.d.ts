import { DefaultSession, DefaultUser } from "next-auth";
import { JWT as DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session extends DefaultSession {
    accessToken?: string;
    refreshToken?: string;
    error?: string;
    user: {
      id: string;
      firstName: string;
      lastName: string;
      role: Role;
      status: string;
      phoneNo?: string;
      age?: number;
      isVerified?: boolean;
      emailVerified?: boolean;
      phoneVerified?: boolean;
      isSeller?: boolean;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id: string;
    accessToken: string;
    refreshToken: string;
    createdAt?: string;
    updatedAt?: string;
    deviceKey?: string;
    resetPasswordToken?: string;
    resetPasswordExpires?: string;
    countryCode?: string;
    role: Role;
    status: string;
    phoneNo?: string;
    age?: number;
    isVerified?: boolean;
    emailVerified?: boolean;
    phoneVerified?: boolean;
    isSeller?: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    accessToken?: string;
    refreshToken?: string;
    id?: string;
    role?: Role;
    status?: string;
    phoneNo?: string;
    age?: number;
    isVerified?: boolean;
    emailVerified?: boolean;
    phoneVerified?: boolean;
    isSeller?: boolean;
    exp?: number;
  }
}

interface Role {
  _id: string;
  name: string;
  permissions: {
    [key: string]: boolean;
  };
}
