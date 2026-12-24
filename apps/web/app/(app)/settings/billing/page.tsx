// apps/web/app/(app)/settings/billing/page.tsx
import { BillingContent } from "@/components/settings/billing-content";
import { HorizonHero } from "@/components/motion/horizon-hero";
import { Reveal } from "@/components/motion/reveal";

export default function BillingPage() {
  return (
    <>
      <HorizonHero lines={["Billing"]} subtitle="Manage your subscription and payment details" />
      <Reveal>
        <BillingContent />
      </Reveal>
    </>
  );
}
