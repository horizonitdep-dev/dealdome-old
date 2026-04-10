"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  User,
  Crown,
  Bell,
  FileText,
  MapPin,
  LogOut,
  Settings,
  DollarSign,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useMutation } from "@tanstack/react-query";
import { authQueries } from "@/react-queries/auth";
import { Logout } from "@/app/api/auth";
import { useRouter } from "next/navigation";
import { useUserSessionStore } from "@/store/user-session";

export function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { user, clearSession } = useUserSessionStore((s) => s);

  const menuItems = [
    {
      href: "/settings/profile",
      icon: User,
      label: "Profile",
    },
    {
      href: "/plan",
      icon: DollarSign,
      label: "Premium Plans",
    },
    {
      href: "/plan/custom",
      icon: Crown,
      label: "Your Custom Plans",
    },
    {
      href: "/settings/notifications",
      icon: Bell,
      label: "Notification",
    },
    {
      href: "/settings/my-ads",
      icon: FileText,
      label: "My Ads",
    },
    {
      href: "/settings/address",
      icon: MapPin,
      label: "Address",
    },
    {
      href: "/settings/user-settings",
      icon: Settings,
      label: "User Settings",
    },
  ];

  const { mutateAsync: handleLogout } = useMutation({
    mutationKey: [authQueries.logout.key],
    mutationFn: Logout,
    onSuccess: () => {
      clearSession();
      router.push("/login");
      setOpen(false);
    },
  });

  if (!user) {
    return (
      <Link
        href="/login"
        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        <LogOut className="h-4 w-4" />
        <span className="hidden min-[450px]:block">Login or Sign up</span>
        <span className="block min-[450px]:hidden">Login</span>
      </Link>
    );
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger className="flex items-center gap-2 rounded-md p-1 transition-colors outline-none cursor-pointer hover:bg-secondary-10">
        <Avatar className="h-8 w-8">
          <AvatarImage
            src={
              user?.image ||
              "https://api.dicebear.com/9.x/lorelei/svg?seed=Sophia"
            }
            alt={user.firstName || "User"}
          />
          <AvatarFallback className="text-xs border bg-primary text-white">
            {user.firstName?.charAt(0)?.toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>
        <span className="hidden max-w-[80px] truncate text-sm font-medium sm:block">
          {user?.firstName} {user?.lastName}
        </span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel className="font-normal">
          <div className="border-b flex flex-col space-y-2">
            <p className="text-sm font-medium p-2 leading-none">My Account</p>
          </div>
        </DropdownMenuLabel>

        {menuItems.map((item) => (
          <DropdownMenuItem
            key={item.href}
            asChild
            className="px-4 hover:bg-primary hover:text-white focus:text-white"
          >
            <Link
              href={item.href}
              className="flex w-full items-center gap-2 cursor-pointer px-2 py-2"
              onClick={() => setOpen(false)}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          </DropdownMenuItem>
        ))}

        <DropdownMenuItem
          className="flex items-center gap-2 text-destructive focus:text-destructive cursor-pointer 
                          hover:bg-destructive hover:text-destructive-foreground px-5
                          "
          onClick={() => {
            handleLogout?.();
          }}
        >
          <LogOut className="h-4 w-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
