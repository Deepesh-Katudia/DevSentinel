"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { AppNav } from "@/components/layout/app-nav";
import { Footer } from "@/components/ui/footer";
import { OrgProvider, useOrg } from "@/contexts/org-context";
import { SWRProvider } from "@/lib/swr-config";

function OrgGuard({ children }: { children: React.ReactNode }) {
  const { org, isLoading } = useOrg();
  const router = useRouter();
  const pathname = usePathname();

  const allowedWithoutOrg = pathname === "/onboarding" || pathname === "/dashboard";

  useEffect(() => {
    if (!isLoading && !org && !allowedWithoutOrg) {
      router.replace("/onboarding");
    }
  }, [isLoading, org, allowedWithoutOrg, router]);

  // Only block rendering on the very first load (no org data yet).
  // If we already have org data and are re-fetching (e.g. token refresh),
  // keep children mounted so page-level state (active tabs, scroll, etc.) is preserved.
  if (isLoading && !org) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-5 h-5 border-2 border-[var(--ink)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!org && !allowedWithoutOrg) return null;

  return <>{children}</>;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SWRProvider>
      <OrgProvider>
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen flex flex-col bg-[var(--bg)]">
            <AppNav />
            <OrgGuard>
              {/* Trims full-bleed heroes to the scrollbar. Skipped on phones, where wide tables still need to pan. */}
              <div className="flex flex-1 flex-col md:overflow-x-clip">
                <main className="flex-1 max-w-6xl mx-auto w-full px-8 py-8">
                  {children}
                </main>
              </div>
            </OrgGuard>
            <Footer />
          </div>
        </MotionConfig>
      </OrgProvider>
    </SWRProvider>
  );
}
