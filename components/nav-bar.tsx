"use client";
import Link from "next/link";
import { Plus } from "lucide-react";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import logo from "@/public/logo.svg";
import Image from "next/image";
import { ProfileDropdown } from "./profile-dropdown";

const topLinks = [
  { href: "/saved-history", label: "My Search History" },
  { href: "/favorites", label: "Favorites" },
  { href: "/recently-viewed", label: "Recently Viewed" },
  { href: "/chat", label: "Chats" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export function TopBar() {
  const path = usePathname();

  return (
    <nav
      className={cn(
        "w-full flex relative z-50 items-center justify-between container max-w-[1280px] mx-auto px-space-4 min-[1300px]:px-0 py-space-6",
        path == "/" && "pb-0",
        path.startsWith("/auth") && "hidden"
      )}
    >
      <div className="flex items-center  space-x-space-5 text-sm">
        <Link href={"/"}>
          <Image
            src={logo}
            alt="dealdome logo"
            width={140}
            className="w-[120px] min-[450px]:w-auto"
          />
        </Link>
        <div className=" hidden lg:block">
          {topLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="first:space-1 text-xs space-3 mx-dynamic text-secondary-40 hover:text-primary-70 relative"
            >
              {link.label}
              {/* {link.label === "Chats" &&
                currentUser &&
                chats.some((chat) => chat.unreadCount[currentUser] > 0) && (
                  <span className="absolute -top-1 -right-2 bg-primary w-2 h-2 rounded-full"></span>
                )} */}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center space-1 gap-1 sm:gap-gutter-condensed">
        <Link
          href={"/post-ad/select-category"}
          className="hover:underline flex gap-1 items-center text-sm hover:text-primary-80 text-primary font-semibold font-poppins"
        >
          <Plus className="" size={18} />
          <span className="hidden lg:block">Post Your Ad</span>
          <span className="block lg:hidden">Post Ad</span>
        </Link>
        <ProfileDropdown />
      </div>
    </nav>
  );
}
