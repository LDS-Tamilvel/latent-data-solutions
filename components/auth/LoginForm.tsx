"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

interface LoginFormProps {
  googleEnabled: boolean;
  githubEnabled: boolean;
}

export function LoginForm({ googleEnabled, githubEnabled }: LoginFormProps) {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <h1 className="font-display text-3xl font-bold text-slate-950">Sign in to the academy</h1>
      <p className="mt-3 text-sm text-slate-500">Continue to your learning dashboard, labs, and certification progress.</p>
      {(googleEnabled || githubEnabled) && (
        <div className="mt-6 space-y-3">
          {googleEnabled && (
            <Button type="button" variant="secondary" className="w-full" onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
              <span className="mr-2 text-base font-bold text-[#DB4437]">G</span>
              Continue with Google
            </Button>
          )}
          {githubEnabled && (
            <Button type="button" variant="secondary" className="w-full" onClick={() => signIn("github", { callbackUrl: "/dashboard" })}>
              <Github className="mr-2 h-4 w-4" />
              Continue with GitHub
            </Button>
          )}
        </div>
      )}
      <form
        className="mt-6 space-y-4"
        onSubmit={async (event) => {
          event.preventDefault();
          setLoading(true);
          setError("");

          const response = await signIn("credentials", {
            email: form.email,
            password: form.password,
            redirect: false
          });

          setLoading(false);

          if (response?.error) {
            setError("Invalid email or password.");
            return;
          }

          router.push("/dashboard");
          router.refresh();
        }}
      >
        <Input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
        />
        <Input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
        />
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </Card>
  );
}
