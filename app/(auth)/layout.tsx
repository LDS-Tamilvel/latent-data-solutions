import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell flex min-h-screen items-center justify-center bg-hero-mesh px-6 py-16">
      {children}
    </div>
  );
}
