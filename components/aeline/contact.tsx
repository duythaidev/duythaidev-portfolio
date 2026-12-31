"use client";

import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import type React from "react";
import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { AvatarStack, Chip } from "./ui";

export function Contact({ locale }: { locale: Locale }) {
  const { profile } = getContent(locale);
  const t = getDictionary(locale).contact;

  const fields = [
    { id: "name", label: t.name, type: "text", placeholder: t.namePlaceholder },
    { id: "email", label: t.email, type: "email", placeholder: t.emailPlaceholder },
  ] as const;

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? t.errorFallback);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : t.errorFallback);
    }
  };

  return (
    <section id="contact" className="px-2 pb-2">
      <div className="panel relative overflow-hidden bg-[#123a52]">
        <img
          src="/aeline/cta-bg.avif"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04202f]/62 via-[#04202f]/28 to-transparent" />

        <div className="relative grid gap-10 px-6 py-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-12 md:px-[3.25rem] md:py-16">
          <div data-reveal className="text-white">
            <div className="flex items-center gap-3">
              <AvatarStack size={26} />
              <span className="mono-label text-white/70">{t.trusted}</span>
            </div>

            <h2 className="display mt-7 max-w-[30rem] text-[clamp(1.9rem,3.4vw,2.85rem)]">
              {t.title}
            </h2>

            <p className="mt-5 max-w-[27rem] text-[0.9375rem] leading-relaxed text-white/72">
              {t.body}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Chip tone="lime">{t.availability}</Chip>
              <Chip tone="glass">{t.location}</Chip>
              <Chip tone="glass">{t.gmt}</Chip>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 text-[13px] text-white/72">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Mail className="size-3.5" /> {profile.email}
              </a>
              <span className="flex items-center gap-2.5">
                <Clock className="size-3.5" /> {t.replyTime}
              </span>
              <span className="flex items-center gap-2.5">
                <MapPin className="size-3.5" /> {t.remote}
              </span>
            </div>
          </div>

          <div data-reveal="right" data-reveal-delay="0.1">
            <form
              onSubmit={submit}
              className="rounded-[28px] bg-white p-5 shadow-[0_24px_60px_rgba(0,0,0,0.18)] md:p-6"
            >
              <p className="mono-label text-[#8a8a8a]">{t.formTitle}</p>

              <div className="mt-4 space-y-3.5">
                {fields.map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="mono-label mb-1.5 block text-[#a0a0a0]">
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      required
                      placeholder={f.placeholder}
                      value={form[f.id]}
                      onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                      className="h-11 w-full rounded-xl border border-transparent bg-[#f4f4f4] px-3.5 text-[13.5px] text-[#050505] outline-none transition-colors placeholder:text-[#a8a8a8] focus:border-[#050505] focus:bg-white"
                    />
                  </div>
                ))}

                <div>
                  <label htmlFor="message" className="mono-label mb-1.5 block text-[#a0a0a0]">
                    {t.message}
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={3}
                    placeholder={t.messagePlaceholder}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none rounded-xl border border-transparent bg-[#f4f4f4] px-3.5 py-3 text-[13.5px] leading-relaxed text-[#050505] outline-none transition-colors placeholder:text-[#a8a8a8] focus:border-[#050505] focus:bg-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#d6fd70] transition-colors hover:bg-[#c9f556]"
              >
                <span className="mono-label text-[#050505]">
                  {status === "sending" ? t.sending : status === "sent" ? t.sent : t.send}
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-[#050505] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-3.5 text-[#d6fd70]" />
                </span>
              </button>

              {status === "sent" && (
                <p className="mt-3 text-center text-[11px] text-[#050505]">{t.sentNote}</p>
              )}
              {status === "error" && (
                <p role="alert" className="mt-3 text-center text-[11px] text-[#ff3336]">
                  {error} {t.errorSuffix}
                </p>
              )}

              <p className="mt-3 text-center text-[11px] leading-relaxed text-[#a0a0a0]">
                {t.orEmail}{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[#050505] underline underline-offset-2"
                >
                  {profile.email}
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
