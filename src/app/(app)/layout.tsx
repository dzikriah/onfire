
import { Nav } from "@/components/nav";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex">
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="border-r border-border/40 bg-sidebar text-sidebar-foreground fixed h-full"
        >
          <SidebarHeader>
            <Link href="/dashboard" className="flex items-center gap-2">
              <Logo className="size-7 text-orange-500" />
              <span className="text-lg font-semibold">WorkAbroadly</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <Nav />
          </SidebarContent>
          <SidebarFooter className="p-2 space-y-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="w-full justify-start gap-2 px-2 h-11">
                      <Avatar className="h-8 w-8">
                          <AvatarImage src="https://picsum.photos/seed/user/100/100" alt="User" />
                          <AvatarFallback>SJ</AvatarFallback>
                      </Avatar>
                      <div className="text-left">
                          <p className="text-sm font-medium leading-none">Sarah Johnson</p>
                          <p className="text-xs leading-none text-muted-foreground">
                              Professional
                          </p>
                      </div>
                  </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 mb-2" align="start" forceMount>
              <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Sarah Johnson</p>
                  <p className="text-xs leading-none text-muted-foreground">
                      s.johnson@example.com
                  </p>
                  </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <Link href="/profile">
                  <DropdownMenuItem>Profile</DropdownMenuItem>
              </Link>
              <Link href="/profile?tab=billing">
                  <DropdownMenuItem>Billing</DropdownMenuItem>
              </Link>
              <Link href="/profile?tab=account">
                  <DropdownMenuItem>Settings</DropdownMenuItem>
              </Link>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
          </DropdownMenu>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 md:ml-64">{children}</main>
      </div>
    </SidebarProvider>
  );
}
