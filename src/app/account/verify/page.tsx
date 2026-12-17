"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function VerifyPage() {
  const [verified, setVerified] = useState(false);
  return (
    <section className="bg-background"><div className="page py-16 md:py-24 max-w-md">
      <h1 className="font-display text-4xl">Verify your email</h1>
      <p className="mt-3 text-sm text-muted-foreground">This is a frontend demo screen for the email verification flow.</p>
      {verified ? (
        <div className="mt-8 border border-mist p-6"><p className="text-sm">Email verified (demo).</p><Button asChild className="mt-4"><Link href="/account/dashboard">Go to dashboard</Link></Button></div>
      ) : (
        <Button className="mt-8" onClick={() => setVerified(true)}>Confirm verification (demo)</Button>
      )}
    </div></section>
  );
}
