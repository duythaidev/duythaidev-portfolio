"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { GuestbookEntry } from "@/lib/types";
import { SectionHead } from "./ui";

const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));

export function Guestbook({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).guestbook;
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setState("loading");
    fetch("/api/guestbook", { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(t.errorFallback);
        setEntries((await res.json()) as GuestbookEntry[]);
        setState("idle");
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : t.errorFallback);
        setState("error");
      });
    return () => controller.abort();
  }, [t.errorFallback]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, message, website }),
      });
      const data = (await res.json()) as GuestbookEntry & { error?: string };
      if (!res.ok) throw new Error(data.error ?? t.saveFallback);
      setEntries((prev) => [data, ...prev]);
      setName("");
      setMessage("");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : t.saveFallback);
      setState("error");
    }
  };

  return (
    <section id="guestbook" className="section-y">
      <div className="shell">
        <div data-reveal>
          <SectionHead
            tag={t.tag}
            align="left"
            title={
              <>
                {t.titleLine1}
                <br className="hidden md:block" /> {t.titleLine2}
              </>
            }
            sub={t.sub}
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          <form
            data-reveal="scroll"
            onSubmit={submit}
            className="self-start rounded-[28px] border border-[#efeff2] bg-white p-6 md:p-8"
          >
            <p className="eyebrow">{t.sign}</p>
            <div className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="gb-name" className="mono-label mb-1.5 block text-[#a0a0a0]">
                  {t.name}
                </label>
                <input
                  id="gb-name"
                  required
                  minLength={2}
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="h-11 w-full rounded-xl bg-[#f2f2f2] px-3.5 text-[13.5px] outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
                />
              </div>
              <div>
                <label htmlFor="gb-message" className="mono-label mb-1.5 block text-[#a0a0a0]">
                  {t.note}
                </label>
                <textarea
                  id="gb-message"
                  required
                  minLength={4}
                  maxLength={600}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.notePlaceholder}
                  className="w-full resize-none rounded-xl bg-[#f2f2f2] px-3.5 py-3 text-[13.5px] leading-relaxed outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
                />
              </div>
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="gb-website">{t.website}</label>
                <input
                  id="gb-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={state === "sending"}
              className="group mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#d6fd70] transition-colors hover:bg-[#c9f556] disabled:opacity-60"
            >
              <span className="mono-label text-[#050505]">
                {state === "sending" ? t.saving : t.add}
              </span>
              <ArrowRight
                className="size-3.5 text-[#050505] transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </button>

            {state === "sent" && (
              <p className="mt-3 text-center text-[11px] text-[#050505]">{t.sent}</p>
            )}
            {state === "error" && (
              <p role="alert" className="mt-3 text-center text-[11px] text-[#ff3336]">
                {error}
              </p>
            )}
          </form>

          <div
            data-reveal="right"
            data-reveal-delay="0.08"
            className="rounded-[28px] border border-[#efeff2] bg-white p-6 md:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#efeff2] pb-4">
              <p className="eyebrow">{t.recent}</p>
              <span className="mono-label text-[10px] text-[#a0a0a0]">
                {String(entries.length).padStart(2, "0")} {t.entries}
              </span>
            </div>

            {state === "loading" && (
              <p className="py-10 text-center text-[13px] text-[#8a8a8a]">{t.loading}</p>
            )}
            {state !== "loading" && entries.length === 0 && (
              <p className="py-10 text-center text-[13px] text-[#8a8a8a]">{t.empty}</p>
            )}

            <ol className="divide-y divide-[#efeff2]">
              {entries.map((entry) => (
                <li key={entry.id} className="flex gap-4 py-4">
                  <span className="mono-label w-5 shrink-0 pt-[3px] text-[10px] text-[#a0a0a0]">
                    →
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] leading-relaxed text-[#050505]">{entry.message}</p>
                    <p className="mono-label mt-2 text-[9.5px] text-[#8a8a8a]">
                      {entry.name} / {formatDate(entry.createdAt, locale)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
