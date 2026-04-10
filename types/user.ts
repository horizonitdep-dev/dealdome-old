interface Permissions {
  [key: string]: string; // e.g. { none: "none" } or more in future
}

interface Role {
  _id: string;
  name: string;
  permissions: Permissions;
  createdAt?: string;
  updatedAt: string;
}

export interface User {
  _id: string;
  name?: string;
  firstName: string;
  lastName: string;
  phoneNo: string;
  countryCode: string;
  email: string;
  age: number;
  status: string;
  isVerified?: boolean;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  isSeller: boolean;
  image?: string;
  deviceKey?: string;
  role: Role | null;
  documents?: { name: string; url: string; value: string }[]; // or define type if you know the structure
  resetPasswordToken?: string;
  resetPasswordExpires?: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
