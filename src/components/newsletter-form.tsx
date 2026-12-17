"use client";

import { useId, useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Status = "idle" | "error" | "success";

export default function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    // TODO: connect a newsletter provider (Mailchimp, Buttondown, Resend…) here.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  if (status === "success") {
    return (
      <p
        role="status"
        className="self-end border border-olive px-4 py-3 text-sm text-sand sm:min-w-[22rem]"
      >
        You are on the list. Look out for a note from the lab, new formulas,
        restocks, and stockist news.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full self-end sm:max-w-md">
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="your@email.com"
          value={email}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? `${id}-error` : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          className="flex-1 border-panel text-sand placeholder:text-grey focus-visible:border-sand"
        />
        <Button type="submit" variant="light" className="shrink-0">
          Subscribe
        </Button>
      </div>
      {status === "error" && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-[#de9c48]">
          Enter a valid email address, like name@example.com.
        </p>
      )}
    </form>
  );
}
