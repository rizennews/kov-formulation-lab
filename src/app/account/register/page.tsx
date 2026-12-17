"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { store } from "@/lib/store";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    store.setUser({ name: form.name, email: form.email, password: form.password });
    store.setSession({ email: form.email, name: form.name });
    store.setProfile({ name: form.name, email: form.email, phone: "", address: "", city: "" });
    router.push("/account/dashboard");
  }

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24">
        <div className="mx-auto max-w-md">
          <h1 className="font-display text-4xl">Create account</h1>
          <p className="mt-3 text-sm text-muted-foreground">Save your details and track orders.</p>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full">Create account</Button>
          </form>
          <p className="mt-6 text-sm text-muted-foreground">
            Already have an account? <Link href="/account/login" className="text-link">Sign in</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
