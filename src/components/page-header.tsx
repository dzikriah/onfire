"use client";

import Link from "next/link";
import { Menu, User } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  showProfile?: boolean;
  sidebarOpen?: boolean;
  onMenuClick?: () => void;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumb,
  showProfile = false,
  sidebarOpen,
  onMenuClick,
}: PageHeaderProps) {
  return (
    <div className="border-b bg-card p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {onMenuClick && !sidebarOpen && (
            <button
              onClick={onMenuClick}
              className="hidden md:flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
          <div>
            {breadcrumb && (
              <div className="mb-2 text-xs text-muted-foreground">
                {breadcrumb}
              </div>
            )}
            <h1 className="text-2xl font-bold">{title}</h1>
            {subtitle && (
              <p className="text-muted-foreground">{subtitle}</p>
            )}
          </div>
        </div>
        {showProfile && (
          <Link href="/profile">
            <div className="flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-80">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-secondary">
                <User className="h-6 w-6 text-foreground" />
              </div>
              <div className="text-foreground">
                <div className="font-semibold">Sarah Johnson</div>
                <div className="text-xs text-muted-foreground">
                  Professional Member
                </div>
              </div>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
