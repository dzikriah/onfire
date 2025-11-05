"use client"

import { Zap } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface UserPlanBadgeProps {
  usage: {
    totalCredits: number;
    usedCredits: number;
    remainingCredits: number | string;
  };
  planType: string;
  showDetails?: boolean;
}

export default function UserPlanBadge({ usage, planType, showDetails = false }: UserPlanBadgeProps) {
  const percentageUsed = (usage.usedCredits / usage.totalCredits) * 100

  return (
    <div className="w-full rounded-lg bg-sidebar-accent/40 p-3 text-sm text-sidebar-foreground">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold">{planType} Plan</span>
        <div className="flex items-center gap-1 text-orange-400">
          <Zap className="w-4 h-4" />
          <span className="font-bold">{usage.remainingCredits}</span>
        </div>
      </div>
      {showDetails && (
        <>
          <Progress value={percentageUsed} className="h-2 bg-sidebar-accent/50" />
          <p className="text-xs text-sidebar-foreground/70 mt-1.5">
            {usage.usedCredits} of {usage.totalCredits} credits used.
          </p>
        </>
      )}
    </div>
  )
}
