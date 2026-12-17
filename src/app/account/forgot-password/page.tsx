"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="bg-background">
      <div className="page py-16 md:py-24">
        <div className="mx-auto max-w-md">
          <h1 className="font-display text-4xl">Reset password</h1>
          <p className="mt-3 text-sm text-muted-foreground">Enter your email and we’ll send a reset link (demo frontend).</p>
          {sent ? (
            <div className="mt-8 border border-mist bg-card/30 p-6">
              <p className="text-sm">If an account exists for <span className="font-medium">{email}</span>, a reset link would be sent.</p>
              <p className="mt-2 text-sm text-muted-foreground">This is a frontend demo with no real email service.</p>
              <Button asChild className="mt-5"><Link href="/account/login">Back to sign in</Link></Button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full">Send reset link</Button>
            </form>
          )}
          <p className="mt-6 text-sm text-muted-foreground"><Link href="/account/login" className="text-link">Back to sign in</Link></p>
        </div>
      </div>
    </section>
  );
}
