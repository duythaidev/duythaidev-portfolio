"use client";

import type React from "react";
import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Clock } from "lucide-react";
import { AvatarStack, Chip } from "./ui";
import { profile } from "@/data/portfolio";

const fields = [
  { id: "name", label: "Name", type: "text", placeholder: "Your name" },
  { id: "email", label: "Email", type: "email", placeholder: "you@company.com" },
] as const;

export function Contact() {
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
      if (!res.ok) throw new Error(data.error ?? "Không gửi được tin nhắn.");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Không gửi được tin nhắn.");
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
              <span className="mono-label text-white/70">
                Trusted by teams of 5 to 500
              </span>
            </div>

            <h2 className="display mt-7 max-w-[30rem] text-[clamp(1.9rem,3.4vw,2.85rem)]">
              Let&apos;s build something worth shipping
            </h2>

            <p className="mt-5 max-w-[27rem] text-[0.9375rem] leading-relaxed text-white/72">
              I take on a small number of engagements at a time so the work gets
              real attention. Tell me what you&apos;re building and I&apos;ll tell
              you honestly whether I&apos;m the right fit.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Chip tone="lime">{profile.availability}</Chip>
              <Chip tone="glass">{profile.location}</Chip>
              <Chip tone="glass">GMT+7</Chip>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 text-[13px] text-white/72">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Mail className="size-3.5" /> {profile.email}
              </a>
              <span className="flex items-center gap-2.5">
                <Clock className="size-3.5" /> Usually replies within a day
              </span>
              <span className="flex items-center gap-2.5">
                <MapPin className="size-3.5" /> Remote-first, open to relocation
              </span>
            </div>
          </div>

          <div data-reveal="right" data-reveal-delay="0.1">
            <form
              onSubmit={submit}
              className="rounded-[28px] bg-white p-5 shadow-[0_24px_60px_rgba(0,0,0,0.18)] md:p-6"
            >
              <p className="mono-label text-[#8a8a8a]">Start a conversation</p>

              <div className="mt-4 space-y-3.5">
                {fields.map((f) => (
                  <div key={f.id}>
                    <label
                      htmlFor={f.id}
                      className="mono-label mb-1.5 block text-[#a0a0a0]"
                    >
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      required
                      placeholder={f.placeholder}
                      value={form[f.id]}
                      onChange={(e) =>
                        setForm({ ...form, [f.id]: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-transparent bg-[#f4f4f4] px-3.5 text-[13.5px] text-[#050505] outline-none transition-colors placeholder:text-[#a8a8a8] focus:border-[#050505] focus:bg-white"
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="message"
                    className="mono-label mb-1.5 block text-[#a0a0a0]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={3}
                    placeholder="What are you building, and what's in the way?"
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
                  {status === "sending"
                    ? "Sending…"
                    : status === "sent"
                      ? "Message saved"
                      : "Send message"}
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-[#050505] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-3.5 text-[#d6fd70]" />
                </span>
              </button>

              {status === "sent" && (
                <p className="mt-3 text-center text-[11px] text-[#050505]">
                  Tin nhắn đã được lưu. Cảm ơn bạn. Tôi sẽ trả lời sớm.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="mt-3 text-center text-[11px] text-[#ff3336]">
                  {error} Gửi trực tiếp qua email bên dưới cũng được.
                </p>
              )}

              <p className="mt-3 text-center text-[11px] leading-relaxed text-[#a0a0a0]">
                Or email directly at{" "}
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
