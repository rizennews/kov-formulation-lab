"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { store } from "@/lib/store";

export default function NotifyMe({ productName }: { productName: string }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <form
      className="mt-5 border-t border-mist pt-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
        store.addNotify({ productName, email, at: new Date().toISOString() });
        setDone(true);
      }}
    >
      <p className="text-sm font-medium">Get notified when it’s back</p>
      <p className="mt-1 text-xs text-muted-foreground">We’ll email you when {productName} is available.</p>
      {done ? (
        <p className="mt-3 text-sm text-caramel">You’re on the list.</p>
      ) : (
        <div className="mt-3 flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="h-10 min-w-0 flex-1 border border-mist bg-transparent px-3 text-sm outline-none"
          />
          <Button type="submit" variant="outline">Notify me</Button>
        </div>
      )}
    </form>
  );
}
