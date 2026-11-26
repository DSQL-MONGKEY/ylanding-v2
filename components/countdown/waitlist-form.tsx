"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

type Status = "idle" | "error" | "success";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage("Masukkan alamat email yang valid.");
      return;
    }

    setStatus("success");
    setMessage("Terima kasih. Email Anda sudah masuk ke waiting list.");
    setEmail("");
  }

  return (
    <div>
      <p className="text-sm font-medium text-brand-navy">Daftar waiting list</p>
      <p className="mt-1 text-xs leading-5 text-brand-slate">
        Jadilah yang pertama tahu saat babak baru Yellow Fiber dibuka.
      </p>

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 flex items-start gap-3 rounded-[1.25rem] border border-brand-cyan/30 bg-white/70 p-4 text-sm leading-6 text-brand-navy"
        >
          <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
          <span>{message}</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4" noValidate>
          <label htmlFor="waitlist-email" className="sr-only">
            Email
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              id="waitlist-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status === "error") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
              autoComplete="email"
              placeholder="nama@email.com"
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? "waitlist-error" : undefined}
              className="min-h-12 w-full rounded-full border border-brand-navy/15 bg-white/80 px-4 text-sm text-brand-ink outline-hidden transition-colors placeholder:text-brand-slate/70 focus:border-brand-cyan"
            />
            <Button type="submit" size="md" className="shrink-0" icon="arrow-right">
              Daftar
            </Button>
          </div>

          {status === "error" ? (
            <p id="waitlist-error" role="alert" className="mt-2 text-xs text-brand-navy">
              {message}
            </p>
          ) : (
            <p className="mt-2 text-[0.65rem] leading-4 text-brand-slate">
              Demo: email tidak dikirim atau disimpan ke server.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
