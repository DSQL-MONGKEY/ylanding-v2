"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

type Errors = Partial<Record<"name" | "email" | "topic" | "message", string>>;

const topics = ["Pemasangan baru", "Tagihan", "Gangguan teknis", "Akun", "Lainnya"];

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [reference, setReference] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: Errors = {};
    if (name.length < 2) nextErrors.name = "Masukkan nama lengkap Anda.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Masukkan alamat email yang valid.";
    if (!topic) nextErrors.topic = "Pilih topik yang ingin dibahas.";
    if (message.length < 20) nextErrors.message = "Tuliskan pesan minimal 20 karakter agar kami bisa membantu.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    setReference(`YF-${String(Date.now()).slice(-6)}`);
    setStatus("sent");
    form.reset();
  }

  if (status === "sent") {
    return (
      <div role="status" aria-live="polite" className="rounded-[1.5rem] border border-brand-navy/10 bg-white p-7">
        <span className="grid size-11 place-items-center rounded-full bg-brand-yellow text-brand-deep">
          <Icon name="check" className="size-5" />
        </span>
        <h2 className="mt-5 text-xl font-semibold tracking-[-0.035em] text-brand-navy">
          Pesan Anda sudah dicatat.
        </h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-brand-slate">
          Nomor referensi <strong className="font-medium text-brand-navy">{reference}</strong>. Tim
          kami akan menghubungi Anda melalui email yang terdaftar.
        </p>
        <p className="mt-4 text-xs leading-5 text-brand-slate">
          Formulir demo: pesan tidak dikirim atau disimpan ke server.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-5"
          onClick={() => {
            setStatus("idle");
            setReference("");
          }}
        >
          Kirim pesan lain
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[1.5rem] border border-brand-navy/10 bg-white p-6 sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-brand-navy">
            Nama lengkap
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="min-h-11 w-full rounded-xl border border-brand-navy/15 bg-white px-3.5 text-sm text-brand-ink outline-hidden focus:border-brand-cyan"
            placeholder="Nama Anda"
          />
          {errors.name ? <p id="name-error" role="alert" className="mt-1.5 text-xs font-medium text-brand-navy">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-brand-navy">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="min-h-11 w-full rounded-xl border border-brand-navy/15 bg-white px-3.5 text-sm text-brand-ink outline-hidden focus:border-brand-cyan"
            placeholder="nama@email.com"
          />
          {errors.email ? <p id="email-error" role="alert" className="mt-1.5 text-xs font-medium text-brand-navy">{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-brand-navy">
            Nomor telepon <span className="font-normal text-brand-slate">(opsional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="min-h-11 w-full rounded-xl border border-brand-navy/15 bg-white px-3.5 text-sm text-brand-ink outline-hidden focus:border-brand-cyan"
            placeholder="08xx xxxx xxxx"
          />
        </div>
        <div>
          <label htmlFor="topic" className="mb-1.5 block text-xs font-medium text-brand-navy">
            Topik
          </label>
          <select
            id="topic"
            name="topic"
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? "topic-error" : undefined}
            className="field-select min-h-11 w-full rounded-xl border border-brand-navy/15 bg-white px-3.5 pr-9 text-sm text-brand-ink outline-hidden focus:border-brand-cyan"
          >
            <option value="">Pilih topik</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>
          {errors.topic ? <p id="topic-error" role="alert" className="mt-1.5 text-xs font-medium text-brand-navy">{errors.topic}</p> : null}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-brand-navy">
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="w-full resize-y rounded-xl border border-brand-navy/15 bg-white px-3.5 py-3 text-sm leading-6 text-brand-ink outline-hidden focus:border-brand-cyan"
          placeholder="Ceritakan kebutuhan atau kendala Anda."
        />
        {errors.message ? <p id="message-error" role="alert" className="mt-1.5 text-xs font-medium text-brand-navy">{errors.message}</p> : null}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.68rem] leading-5 text-brand-slate">
          Formulir demo: data tidak dikirim atau disimpan. Dengan mengirim, Anda menyetujui
          kebijakan privasi.
        </p>
        <Button type="submit" size="md" disabled={status === "sending"} className="shrink-0">
          {status === "sending" ? "Mengirim..." : "Kirim pesan"}
        </Button>
      </div>
    </form>
  );
}
