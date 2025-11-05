"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookUser,
  Home,
  MessageSquare,
  User,
} from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const links = [
  {
    href: "/dashboard",
    label: "Home",
    icon: <Home />,
  },
  {
    href: "/simulation",
    label: "Cultural Role-Play",
    icon: <BookUser />,
  },
   {
    href: "/chat",
    label: "Expat AI Chat",
    icon: <MessageSquare />,
  },
  {
    href: "/profile",
    label: "Profile",
    icon: <User />,
  },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href} className="w-full">
            <SidebarMenuButton
              isActive={pathname.startsWith(link.href)}
              tooltip={link.label}
              className={cn(
                "w-full justify-start",
                pathname.startsWith(link.href) && "bg-sidebar-accent text-sidebar-accent-foreground"
              )}
            >
              {link.icon}
              <span>{link.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
