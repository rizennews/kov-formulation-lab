"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { store } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const user = store.getUser();
    if (!user || user.email !== email) {
      setError("No account found for this email (demo frontend). Please register.");
      return;
    }
    store.setSession({ email: user.email, name: user.name });
    router.push("/account/dashboard");
  }

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24">
        <div className="mx-auto max-w-md">
          <h1 className="font-display text-4xl">Sign in</h1>
          <p className="mt-3 text-sm text-muted-foreground">Access your orders and account details.</p>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="password">Password</Label>
                <Link href="/account/forgot-password" className="text-xs text-link">Forgot password?</Link>
              </div>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full">Sign in</Button>
          </form>
          <p className="mt-6 text-sm text-muted-foreground">
            No account? <Link href="/account/register" className="text-link">Create one</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
