"use client";

import { ArrowUp, RotateCcw, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { Avatar3D } from "./avatar-3d";

type Msg = { role: "user" | "assistant"; content: string };

export function AgentChat({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).agentChat;
  const SUGGESTIONS = [...t.suggestions];
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [gesture, setGesture] = useState<"idle" | "wave">("idle");
  const [modelReady, setModelReady] = useState(false);

  const handleModelReady = useCallback(() => setModelReady(true), []);

  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const speechTimer = useRef<number | null>(null);
  const touchedRef = useRef(false);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioQueueRef = useRef<string[]>([]);
  const playingRef = useRef(false);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      if (!touchedRef.current) setOpen(true);
    }, 2200);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    setGesture("wave");
    const id = window.setTimeout(() => setGesture("idle"), 3000);
    return () => window.clearTimeout(id);
  }, [open]);

  const clearAudioQueue = useCallback(() => {
    for (const url of audioQueueRef.current) URL.revokeObjectURL(url);
    audioQueueRef.current = [];
    playingRef.current = false;
    const audio = audioElRef.current;
    if (audio) {
      audio.pause();
      audio.onended = null;
      audio.src = "";
    }
  }, []);

  useEffect(
    () => () => {
      abortRef.current?.abort();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (speechTimer.current) window.clearTimeout(speechTimer.current);
      clearAudioQueue();
    },
    [clearAudioQueue],
  );

  const playNextAudio = useCallback(() => {
    const audio = audioElRef.current;
    const next = audioQueueRef.current.shift();
    if (!audio || !next) {
      playingRef.current = false;
      setSpeaking(false);
      return;
    }
    playingRef.current = true;
    setSpeaking(true);
    audio.src = next;
    audio.onended = () => {
      URL.revokeObjectURL(next);
      playNextAudio();
    };
    audio.play().catch(() => {
      URL.revokeObjectURL(next);
      playNextAudio();
    });
  }, []);

  const enqueueAudio = useCallback(
    (base64: string) => {
      try {
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        const url = URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
        audioQueueRef.current.push(url);
        if (!audioElRef.current) audioElRef.current = new Audio();
        if (!playingRef.current) playNextAudio();
      } catch {}
    },
    [playNextAudio],
  );

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (speechTimer.current) {
      window.clearTimeout(speechTimer.current);
      speechTimer.current = null;
    }
    clearAudioQueue();
    setSpeaking(false);
  }, [clearAudioQueue]);

  const speak = useCallback(
    (raw: string) => {
      const text = raw
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/[#*_`>]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      if (!text) return;

      stopSpeech();
      const fallbackMs = Math.min(9000, Math.max(1800, text.length * 55));
      const hasVi = /[àáảãạăâđêôơưèéẻẽẹìíỉĩịòóỏõọùúủũụỳýỷỹỵ]/i.test(text);
      const synth =
        typeof window !== "undefined" && "speechSynthesis" in window
          ? window.speechSynthesis
          : null;

      setSpeaking(true);

      if (synth) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = hasVi ? "vi-VN" : "en-US";
        utterance.rate = 1.02;
        utterance.pitch = 1;
        const voices = synth.getVoices();
        const voice =
          voices.find((v) => v.lang === utterance.lang) ||
          voices.find((v) => v.lang.startsWith(hasVi ? "vi" : "en"));
        if (voice) utterance.voice = voice;
        utterance.onend = () => {
          if (speechTimer.current) window.clearTimeout(speechTimer.current);
          speechTimer.current = null;
          setSpeaking(false);
        };
        utterance.onerror = () => setSpeaking(false);
        synth.speak(utterance);
        speechTimer.current = window.setTimeout(() => setSpeaking(false), fallbackMs + 2500);
      } else {
        speechTimer.current = window.setTimeout(() => setSpeaking(false), fallbackMs);
      }
    },
    [stopSpeech],
  );

  const stop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStreaming(false);
    stopSpeech();
  };

  const run = async (history: Msg[]) => {
    setError("");
    setStreaming(true);
    stopSpeech();
    const controller = new AbortController();
    abortRef.current = controller;

    const assistantIndex = history.length;
    setMessages([...history, { role: "assistant", content: "" }]);
    let finalText = "";

    try {
      const res = await fetch("/api/voice", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-12) }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? t.errorFallback);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let text = "";
      let ttsFailed = false;
      let done = false;

      while (true) {
        const { done: streamDone, value } = await reader.read();
        if (streamDone) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          const raw = line.trim();
          if (!raw.startsWith("data:")) continue;
          let data: {
            delta?: string;
            audio?: string;
            done?: boolean;
            ttsFailed?: boolean;
            fallback?: string;
            error?: string;
          };
          try {
            data = JSON.parse(raw.slice(5).trim());
          } catch {
            continue;
          }
          if (data.error) throw new Error(data.error);
          if (data.delta) {
            text += data.delta;
            finalText = text;
            const snapshot = text;
            setMessages((prev) =>
              prev.map((m, i) =>
                i === assistantIndex ? { role: "assistant", content: snapshot } : m,
              ),
            );
          }
          if (data.audio && !controller.signal.aborted) enqueueAudio(data.audio);
          if (data.ttsFailed) ttsFailed = true;
          if (data.done) done = true;
        }
      }

      if (!done) ttsFailed = true;
      if (ttsFailed && finalText.trim() && !controller.signal.aborted) speak(finalText);
    } catch (err) {
      if (!controller.signal.aborted) {
        const message = err instanceof Error ? err.message : t.streamError;
        setError(message);
        setMessages((prev) => prev.filter((m, i) => !(i === assistantIndex && !m.content)));
      }
    } finally {
      abortRef.current = null;
      setStreaming(false);
    }
  };

  const send = (text: string) => {
    const content = text.trim();
    if (!content || streaming) return;
    stopSpeech();
    const history = [...messages, { role: "user" as const, content }];
    setMessages(history);
    setInput("");
    void run(history);
  };

  const retry = () => {
    if (streaming) return;
    const history = messages.filter((m) => m.role === "user");
    if (!history.length) return;
    setMessages(history);
    void run(history);
  };

  const close = () => {
    touchedRef.current = true;
    setOpen(false);
    stop();
  };

  const toggle = () => {
    touchedRef.current = true;
    if (open) close();
    else setOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? t.toggleClose : t.toggleOpen}
        className={cn(
          "fixed bottom-5 right-5 z-[100] grid size-13 place-items-center rounded-full border transition-colors",
          open
            ? "border-[#050505] bg-[#050505] text-[#d6fd70]"
            : "border-[#050505] bg-[#d6fd70] text-[#050505] hover:bg-[#c9f556]",
        )}
        style={{ width: 52, height: 52 }}
      >
        {open ? (
          <X className="size-5" strokeWidth={1.6} />
        ) : (
          <Sparkles className="size-5" strokeWidth={1.6} />
        )}
      </button>

      {open && (
        <div className="chat-panel-in fixed bottom-[86px] right-5 z-[100] h-[min(1040px,calc(100vh-100px))] w-[min(460px,calc(100vw-32px))] overflow-hidden rounded-[28px] border border-white/10 bg-[#05080d] text-white shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(214,253,112,0.10),transparent_62%)]"
          />

          <div className="absolute inset-0 z-50">
            <Avatar3D speaking={speaking} gesture={gesture} onReady={handleModelReady} />
          </div>

          {!modelReady && (
            <div className="pointer-events-none absolute inset-0 z-[55] flex flex-col items-center justify-center gap-3 pb-[160px]">
              <div className="size-9 animate-spin rounded-full border-2 border-[#d6fd70]/20 border-t-[#d6fd70]" />
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                {t.loadingModel}
              </p>
            </div>
          )}

          <div className="pointer-events-none absolute inset-x-0 top-0 z-[60] flex items-start justify-between px-5 pt-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                {t.ask}
              </p>
              {(streaming || speaking) && (
                <p className="mt-1 font-mono text-[9px] text-white/35">
                  {streaming ? t.replying : t.speaking}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={t.close}
              title={t.close}
              className="pointer-events-auto grid size-9 place-items-center rounded-full border border-white/45 bg-white/15 text-white shadow-[0_2px_10px_rgba(0,0,0,0.4)] backdrop-blur transition-colors hover:border-[#d6fd70] hover:bg-[#d6fd70] hover:text-[#050505]"
            >
              <X className="size-[18px]" strokeWidth={2.2} />
            </button>
          </div>

          <div className="chat-lines absolute inset-x-3 bottom-[68px] z-[60] h-[110px] overflow-y-auto">
            <div className="flex min-h-full flex-col justify-end gap-1.5 pb-1">
              {messages.length === 0 && (
                <div className="space-y-1.5">
                  <p className="chat-line max-w-[80%] rounded-2xl border border-white/10 bg-black/35 px-3 py-2 text-[11.5px] leading-snug text-white/75 backdrop-blur-md">
                    {t.greeting}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[10px] text-white/65 backdrop-blur transition-colors hover:border-[#d6fd70]/60 hover:text-white"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "chat-line max-w-[82%] rounded-2xl px-3 py-1.5 text-[11.5px] leading-snug backdrop-blur-md",
                    m.role === "user"
                      ? "ml-auto bg-[#d6fd70] text-[#050505]"
                      : "border border-white/10 bg-black/35 text-white/85",
                  )}
                >
                  {m.content || <span className="opacity-50">{t.thinking}</span>}
                </div>
              ))}

              {error && (
                <div className="chat-line flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/60 px-3 py-1.5 backdrop-blur-md">
                  <p className="min-w-0 truncate text-[10.5px] text-[#ff8a8c]">{error}</p>
                  <button
                    type="button"
                    onClick={retry}
                    className="flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-white/70"
                  >
                    <RotateCcw className="size-3" strokeWidth={1.6} /> {t.retry}
                  </button>
                </div>
              )}
              <div ref={endRef} />
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="absolute inset-x-0 bottom-0 z-[60] flex items-center gap-2 bg-gradient-to-t from-[#05080d] via-[#05080d]/90 to-transparent px-3 pb-3 pt-8"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.inputAria}
              className="h-10 min-w-0 flex-1 rounded-full border border-white/12 bg-white/8 px-4 text-[12.5px] text-white outline-none backdrop-blur placeholder:text-white/35 focus:border-[#d6fd70]/60"
            />
            <button
              type="submit"
              disabled={streaming || !input.trim()}
              aria-label={t.sendAria}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-[#d6fd70] text-[#050505] disabled:opacity-35"
            >
              <ArrowUp className="size-4" strokeWidth={1.8} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
