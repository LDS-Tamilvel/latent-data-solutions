import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function CTABanner() {
  return (
    <Card className="border-primary/10 bg-gradient-to-r from-primary/5 via-white to-secondary/5">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Admissions and access</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950">Start learning now or book an academy walkthrough.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Enter the practice lab, create a student account, or contact Latent Data Solutions for team onboarding,
            custom batch delivery, or white-label academy usage.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/register">
            <Button>Create account</Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary">Book academy intro</Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
