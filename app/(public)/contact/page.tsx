"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

export default function ContactPage() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: "",
    goal: "",
    message: ""
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Admissions</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Plan the right learning path for yourself or your team.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Share the track you care about, your target outcome, and whether this is for self-learning, placement, or
            internal team upskilling. The form writes directly to the local academy database.
          </p>
        </div>
        <Card>
          <form
            className="space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              setLoading(true);
              setStatus("");

              const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
              });

              const payload = (await response.json()) as { message?: string; error?: string };
              setStatus(payload.message || payload.error || "");
              setLoading(false);

              if (response.ok) {
                setForm({
                  name: "",
                  email: "",
                  phone: "",
                  company: "",
                  interest: "",
                  goal: "",
                  message: ""
                });
              }
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                placeholder="Name"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              />
              <Input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                placeholder="Phone"
                value={form.phone}
                onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
              />
              <Input
                placeholder="Company"
                value={form.company}
                onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                placeholder="Interested track (SQL / Excel / Python / AI)"
                value={form.interest}
                onChange={(event) => setForm((current) => ({ ...current, interest: event.target.value }))}
              />
              <Input
                placeholder="Primary goal"
                value={form.goal}
                onChange={(event) => setForm((current) => ({ ...current, goal: event.target.value }))}
              />
            </div>
            <Textarea
              placeholder="Tell us what outcome you want from the academy."
              value={form.message}
              onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
            />
            {status && <p className="text-sm text-slate-600">{status}</p>}
            <Button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send admission enquiry"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
