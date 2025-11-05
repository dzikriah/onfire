"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BotMessageSquare,
  Globe,
  LayoutGrid,
  PlusCircle,
} from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const links = [
  {
    href: "/simulation",
    label: "Simulation",
    icon: <BotMessageSquare />,
  },
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <LayoutGrid />,
  },
  {
    href: "/guides",
    label: "Culture Guides",
    icon: <Globe />,
  },
  {
    href: "/create",
    label: "Create Scenario",
    icon: <PlusCircle />,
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
                pathname.startsWith(link.href) && "bg-accent text-accent-foreground"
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
