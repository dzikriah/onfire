"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, BookUser, User, LogOut, Menu, X, PlusCircle, Globe, MessageSquare } from "lucide-react"
import UserPlanBadge from "@/components/UserPlanBadge"
import { Logo } from "@/components/logo";
import { useUser } from "@/firebase"
import { doc, getDoc } from "firebase/firestore"

export default function AppSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const { user, firestore } = useUser();
  const [usage, setUsage] = useState({
    totalCredits: 0,
    usedCredits: 0,
    remainingCredits: 0,
  });
  const [planType, setPlanType] = useState('...');


  useEffect(() => {
    if (user && firestore) {
      const userDocRef = doc(firestore, "users", user.uid);
      const unsubscribe = getDoc(userDocRef).then(docSnap => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          const totalCredits = data.totalCredits || 0;
          const usedCredits = data.usedCredits || 0;
          setUsage({
            totalCredits,
            usedCredits,
            remainingCredits: totalCredits - usedCredits,
          });
          setPlanType(data.planType || 'Free');
        }
      });
    }
  }, [user, firestore]);

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Home" },
    { href: "/simulation", icon: BookUser, label: "Cultural Role-Play" },
    { href: "/chat", icon: MessageSquare, label: "Expat AI Consultant" },
    { href: "/create", icon: PlusCircle, label: "Create Scenario" },
    { href: "/guides", icon: Globe, label: "Culture Guides"},
    { href: "/profile", icon: User, label: "Profile" },
  ]

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="p-4 border-b border-sidebar-border">
            <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg text-sidebar-foreground">
                <Logo className="h-6 w-6 text-orange-500" />
                <span>WorkAbroadly</span>
            </Link>
      </div>
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard');
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 rounded-md p-2 font-medium transition-colors ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "hover:bg-sidebar-accent/50 text-sidebar-foreground/80"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto p-4 border-t border-sidebar-border space-y-4">
          <UserPlanBadge usage={usage} planType={planType} showDetails={true} />
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md p-2 font-medium transition-colors hover:bg-red-500/10 text-red-500"
        >
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-3 left-3 z-50 p-2 bg-card rounded-full shadow-md border"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar for desktop */}
      <aside
        className="hidden md:flex md:fixed md:top-0 md:left-0 md:h-screen md:w-64 bg-sidebar flex-col"
      >
        {sidebarContent}
      </aside>

      {/* Sidebar for mobile (drawer) */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-black/60" onClick={() => setIsOpen(false)} />
      )}
      <aside
        className={`md:hidden fixed top-0 left-0 h-full z-40 bg-sidebar flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} w-64`}
      >
          {sidebarContent}
      </aside>
    </>
  )
}
