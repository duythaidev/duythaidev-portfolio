"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

type ButtonTone = "lime" | "ink" | "ghost" | "outline";

const toneStyles: Record<
  ButtonTone,
  { root: string; fill: string; circle: string; label: string }
> = {
  lime: {
    root: "bg-[#d6fd70] text-[#131313] hover:text-white",
    fill: "bg-[#131313]",
    circle: "bg-[#131313] text-white",
    label: "",
  },
  ink: {
    root: "bg-[#131313] text-[#d6fd70] hover:text-[#131313]",
    fill: "bg-[#d6fd70]",
    circle:
      "bg-[#d6fd70] text-[#131313] group-hover:bg-[#131313] group-hover:text-[#d6fd70]",
    label: "",
  },
  ghost: {
    root: "h-12 bg-[#122835]/25 px-5 text-white backdrop-blur-sm transition-[background-color,transform] duration-300 hover:scale-95 hover:bg-[#131313]",
    fill: "bg-[#131313]",
    circle: "bg-white text-[#131313]",
    label: "",
  },
  outline: {
    root: "border border-[#e4e4e8] bg-transparent text-[#050505] hover:border-[#131313] hover:text-white",
    fill: "bg-[#131313]",
    circle:
      "bg-[#131313] text-white group-hover:bg-[#d6fd70] group-hover:text-[#131313]",
    label: "",
  },
};

export function ArrowButton({
  href,
  children,
  tone = "lime",
  className,
  size = "md",
  showArrow = true,
}: {
  href: string;
  children: ReactNode;
  tone?: ButtonTone;
  className?: string;
  size?: "md" | "sm";
  showArrow?: boolean;
}) {
  const t = toneStyles[tone];
  return (
    <a
      href={href}
      className={cn(
        "group relative isolate inline-flex items-center overflow-hidden rounded-[5rem]",
        showArrow
          ? size === "md"
            ? "gap-2 py-1 pl-4 pr-1"
            : "gap-2 py-1 pl-4 pr-1"
          : "gap-4",
        t.root,
        className,
      )}
    >
      {tone !== "ghost" && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute z-0 overflow-hidden rounded-full",

            tone === "outline" ? "inset-0" : "inset-1",
          )}
        >
          <span
            className={cn(
              "arrow-btn-fill absolute inset-0 rounded-full opacity-0",
              t.fill,
            )}
          />
        </span>
      )}
      <span
        className={cn(
          "relative z-[2] whitespace-nowrap font-mono text-[16px] font-normal uppercase leading-6 tracking-[0.12em] transition-[transform,color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1",
          t.label,
        )}
      >
        {children}
      </span>
      {showArrow && (
        <span
          className={cn(
            "relative z-[2] grid shrink-0 place-items-center rounded-full transition-colors duration-500",
            size === "md" ? "size-10" : "size-9",
            t.circle,
          )}
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className={cn(
              "transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
              size === "md" ? "size-5" : "size-[18px]",
            )}
          >
            <path
              d="M13.0457 8.13128L5.8733 15.3037L4.69479 14.1252L11.8672 6.95277L5.54568 6.95277L5.54568 5.28636H14.7121V14.4528L13.0457 14.4528V8.13128Z"
              fill="currentColor"
            />
          </svg>
        </span>
      )}
    </a>
  );
}

export function SectionHead({
  tag,
  title,
  sub,
  align = "center",
  action,
  invert = false,
  titleClassName,
}: {
  tag: string;
  title: ReactNode;
  sub?: string;
  align?: "center" | "left";
  action?: ReactNode;
  invert?: boolean;
  titleClassName?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex gap-6",
        centered
          ? "flex-col items-center text-center"
          : "flex-col md:flex-row md:items-end md:justify-between",
      )}
    >
      <div className={cn("flex flex-col gap-5", centered ? "items-center" : "items-start")}>
        <span className={cn("eyebrow", invert && "eyebrow-invert")}>{tag}</span>
        <h2
          className={cn(
            "display text-[clamp(1.85rem,3.6vw,3rem)]",
            centered ? "max-w-[42rem]" : "max-w-[36rem]",
            invert && "text-white",
            titleClassName,
          )}
        >
          {title}
        </h2>
        {sub && (
          <p
            className={cn(
              "text-[0.9375rem] leading-relaxed max-w-[34rem]",
              invert ? "text-white/62" : "text-[#585858]",
            )}
          >
            {sub}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Chip({
  children,
  tone = "muted",
  className,
}: {
  children: ReactNode;
  tone?: "muted" | "lime" | "glass" | "ink";
  className?: string;
}) {
  const tones = {
    muted: "bg-[#f2f2f2] text-[#585858]",
    lime: "bg-[#d6fd70] text-[#050505]",
    glass: "bg-white/12 text-white backdrop-blur-sm",
    ink: "bg-[#050505] text-white",
  };

  return (
    <span
      className={cn(
        "mono-label inline-flex items-center rounded-full px-2.5 py-1 text-[10px] leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function AvatarStack({ size = 28 }: { size?: number }) {
  const people = ["users-1", "users-2", "users-3", "users-4"];
  return (
    <div className="flex items-center -space-x-2">
      {people.map((p, i) => (
        <img
          key={p}
          src={`/aeline/${p}.avif`}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          className="rounded-full border-2 border-white object-cover"
          style={{ width: size, height: size, zIndex: people.length - i }}
        />
      ))}
    </div>
  );
}
