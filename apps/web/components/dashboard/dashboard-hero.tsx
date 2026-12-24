"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { HorizonHero } from "@/components/motion/horizon-hero";
import { Button } from "@/components/ui/button";
import InteractiveHoverButton from "@/components/ui/interactive-hover-button";
import { getDashboardStatus, type DashboardTone } from "@/lib/dashboard-status";
import { cn } from "@/lib/utils";

interface DashboardHeroProps {
  orgName: string;
  isLoading: boolean;
  activeIncidents: number;
  prsReviewed: number;
}

const TONE_DOT: Record<DashboardTone, string> = {
  loading: "bg-[var(--ink-4)] animate-pulse",
  alert: "bg-[var(--neg)] animate-pulse",
  calm: "bg-[var(--pos)]",
};

export function DashboardHero({ orgName, ...activity }: DashboardHeroProps) {
  const router = useRouter();
  const status = getDashboardStatus(activity);

  return (
    <HorizonHero
      size="full"
      lines={["Standing guard over", orgName]}
      subtitle={
        <p role="status">
          <span
            aria-hidden
            className={cn("mr-2.5 inline-block h-2 w-2 rounded-full align-middle", TONE_DOT[status.tone])}
          />
          {status.message}
        </p>
      }
      actions={
        <>
          <Button size="lg" variant="outline" asChild>
            <Link href="/dashboard/prs">See PR reviews</Link>
          </Button>
          <InteractiveHoverButton
            text="Open incidents"
            onClick={() => router.push("/dashboard/incidents")}
            className="h-10 px-8 text-[15px]"
          />
        </>
      }
    />
  );
}
