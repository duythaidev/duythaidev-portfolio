"use client";

import type React from "react";

import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { BorderBeam } from "@/components/border-beam";

interface Project {
  title: string;
  description: string;
  image: string;
  tags?: string[];
  link?: string;
  featured?: boolean;
}

interface ProjectCardProps {
  project: Project;
  index: number;
  isInView: boolean;
}

export function ProjectCard({ project, index, isInView }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    ["7.5deg", "-7.5deg"],
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ["-7.5deg", "7.5deg"],
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}

      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative overflow-hidden rounded-2xl border border-[#e2e2e6] bg-white transition-all duration-700 flex flex-col tracking-tight text-[#050505] w-[22rem] h-[24rem] shadow-[0_2px_10px_rgba(5,5,5,0.06),0_12px_28px_rgba(5,5,5,0.05)] ${
        isHovered
          ? "border-[#050505] shadow-[0_22px_48px_rgba(5,5,5,0.18)]"
          : ""
      } ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {isHovered && (
        <BorderBeam
          size={300}
          duration={8}
          colorFrom="var(--primary)"
          colorTo="#050505"
        />
      )}

      <div
        className="relative overflow-hidden aspect-[4/3] border-b border-[#efeff2] bg-[#f2f2f2]"
        style={{ transform: "translateZ(20px)" }}
      >
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          sizes="352px"
          className={`object-cover object-top transition-transform duration-500 ${isHovered ? "scale-110" : "scale-100"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 p-5"
        style={{ transform: "translateZ(40px)" }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold mb-2 transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-[#585858] mb-0">
              {project.description}
            </p>
          </div>
          <motion.div
            animate={{
              x: isHovered ? 0 : 4,
              y: isHovered ? 0 : 4,
              scale: isHovered ? 1.1 : 1,
            }}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-[#e4e4e8] group-hover:border-[#d6fd70] group-hover:bg-[#d6fd70] group-hover:text-[#050505] transition-colors"
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        style={{
          background:
            "linear-gradient(105deg, transparent 40%, rgba(5,5,5,0.03) 45%, rgba(5,5,5,0.06) 50%, rgba(5,5,5,0.03) 55%, transparent 60%)",
          transform: "translateZ(50px)",
        }}
      />
    </motion.div>
  );
}
