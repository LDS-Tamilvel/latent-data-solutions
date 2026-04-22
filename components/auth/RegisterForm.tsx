"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

interface RegisterFormProps {
  googleEnabled: boolean;
  githubEnabled: boolean;
}

export function RegisterForm({ googleEnabled, githubEnabled }: RegisterFormProps) {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <h1 className="font-display text-3xl font-bold text-slate-950">Create account</h1>
      <p className="mt-3 text-sm text-slate-500">Create a student account to access programs, practice labs, and certification progress.</p>
      {(googleEnabled || githubEnabled) && (
        <div className="mt-6 space-y-3">
          {googleEnabled && (
            <Button type="button" variant="secondary" className="w-full" onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
              <span className="mr-2 text-base font-bold text-[#DB4437]">G</span>
              Sign up with Google
            </Button>
          )}
          {githubEnabled && (
            <Button type="button" variant="secondary" className="w-full" onClick={() => signIn("github", { callbackUrl: "/dashboard" })}>
              <Github className="mr-2 h-4 w-4" />
              Sign up with GitHub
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

          const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
          });

          const payload = (await response.json()) as { error?: string | { message?: string }[] };

          if (!response.ok) {
            setError(typeof payload.error === "string" ? payload.error : "Unable to register.");
            setLoading(false);
            return;
          }

          await signIn("credentials", {
            email: form.email,
            password: form.password,
            redirect: false
          });

          setLoading(false);
          router.push("/dashboard");
          router.refresh();
        }}
      >
        <Input
          placeholder="Full name"
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
        />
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
          {loading ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </Card>
  );
}
