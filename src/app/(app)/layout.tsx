import { Nav } from "@/components/nav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar
        variant="sidebar"
        collapsible="icon"
        className="border-r border-border/40 bg-sidebar text-sidebar-foreground"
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
           <Card className="bg-background/10 border-border/20 text-sidebar-foreground">
                <CardContent className="p-4 space-y-2">
                    <div className="text-center font-semibold">Professional</div>
                    <div className="flex justify-between text-sm">
                        <span>Credits Used:</span>
                        <span>110</span>
                    </div>
                     <div className="flex justify-between text-sm">
                        <span>Remaining Credits:</span>
                        <span>290</span>
                    </div>
                    <Button variant="outline" className="w-full h-8 mt-2 bg-transparent text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border-border/50">Manage Plan</Button>
                </CardContent>
            </Card>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
