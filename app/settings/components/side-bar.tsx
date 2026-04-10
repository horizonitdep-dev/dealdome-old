"use client";
import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import {
  Bell,
  ListOrdered,
  MapPinHouse,
  Settings,
  UserCircle,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const sidebarItems = [
  {
    title: "Profile",
    icon: UserCircle,
    href: "/settings/profile",
    disabled: false,
  },
  {
    title: "Address",
    icon: MapPinHouse,
    href: "/settings/address",
    disabled: false,
  },
  {
    title: "My Ads",
    icon: ListOrdered,
    href: "/settings/my-ads",
    disabled: false,
  },

  {
    title: "Notifications",
    icon: Bell,
    href: "/settings/notifications",
    disabled: false,
  },
  {
    title: "user-settings",
    icon: Settings,
    href: "/settings/user-settings",
    disabled: false,
  },
];

const SettingSideBar = () => {
  const path = usePathname();
  return (
    <SidebarProvider className="w-fit h-fit block">
      <Sidebar
        className="w-fit md:w-64 rounded-lg sticky top-4"
        collapsible="none"
      >
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {sidebarItems.map((item) => {
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        disabled={item.disabled}
                        asChild
                        className="w-fit md:w-full"
                        isActive={path.includes(item.href)}
                      >
                        <Link
                          href={item.href}
                          className={cn(
                            "w-fit font-inter font-semibold",
                            item.disabled && "pointer-events-none"
                          )}
                          aria-disabled={item.disabled}
                          tabIndex={item.disabled ? -1 : undefined}
                        >
                          <item.icon className="h-4 w-4" />
                          <span className="hidden md:block">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
};

export default SettingSideBar;
