"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail } from "lucide-react";

interface UserDocument {
  name: string;
  url: string;
}

interface UserRole {
  name: string;
}

interface UserData {
  _id: string;
  firstName: string;
  lastName: string;
  phoneNo: string;
  countryCode: string;
  email: string;
  age: number;
  image?: string;
  status: string;
  role: UserRole;
  dob: string;
  socialType: string;
  documents: UserDocument[];
  createdAt: string;
  updatedAt: string;
  loggedIn: boolean;
}

interface UserDetailsDialogProps {
  userData: UserData;
  trigger?: React.ReactNode;
}

export default function ProductOwnerDialog({
  userData,
  trigger,
}: UserDetailsDialogProps) {
  const [open, setOpen] = useState(false);

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""}`.toUpperCase();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || <Button variant="outline">View User Details</Button>}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center">User Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* User Avatar and Basic Info */}
          <div className="flex flex-col items-center space-y-4">
            <Avatar className="size-12">
              <AvatarImage
                src={userData.image || "/placeholder.svg"}
                alt={`${userData.firstName} ${userData.lastName}`}
              />
              <AvatarFallback className="text-lg bg-primary text-white font-semibold size-12">
                {getInitials(userData.firstName, userData.lastName)}
              </AvatarFallback>
            </Avatar>
            <div className="text-center">
              <h3 className="text-xl font-semibold">
                {userData.firstName || "Not Available"}{" "}
                {userData.lastName || ""}
              </h3>
            </div>
          </div>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Email
                  </label>
                  <p className="text-sm">{userData.email || "Not Available"}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Phone
                  </label>
                  <p className="text-sm">
                    {userData.countryCode && userData.phoneNo
                      ? `${userData.phoneNo}`
                      : "Not Available"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
