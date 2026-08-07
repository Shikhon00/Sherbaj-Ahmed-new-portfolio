"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import type { MouseEvent } from "react";
import { techCategories, type SkillItem } from "@/data/content";

function TiltTile({ skill, index }: { skill: SkillItem; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [32, -32]), {
    stiffness: 180,
    damping: 14,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-32, 32]), {
    stiffness: 180,
    damping: 14,
  });
  const glareX = useTransform(x, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(y, [-0.5, 0.5], ["10%", "90%"]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 12) * 0.03 }}
      style={{ perspective: 600 }}
      className="group"
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative flex flex-col items-center gap-2 overflow-hidden rounded-lg border border-borderc/70 bg-dark-alt/60 px-2 py-3 sm:py-4 text-center transition-colors duration-300 hover:border-primary/70 hover:bg-dark-alt"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle at ${gx} ${gy}, rgba(0,217,245,0.35), transparent 60%)`
            ),
          }}
        />
        <i
          className={`${skill.icon} animate-breathe relative text-lg sm:text-xl text-body/70 transition-all duration-300 group-hover:text-primary group-hover:drop-shadow-[0_0_16px_rgba(0,217,245,1)]`}
          style={{ animationDelay: `${(index % 10) * 0.22}s`, transform: "translateZ(30px)" }}
        />
        <span
          className="relative text-[0.625rem] leading-tight text-muted transition-colors group-hover:text-white"
          style={{ transform: "translateZ(20px)" }}
        >
          {skill.name}
        </span>
      </motion.div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[50rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 opacity-40 blur-[110px] animate-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(0,217,245,0.6) 0%, rgba(139,45,255,0.45) 45%, transparent 72%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, #ffffff 100%, transparent), radial-gradient(1px 1px at 65% 15%, #ffffff 100%, transparent), radial-gradient(1px 1px at 80% 60%, #ffffff 100%, transparent), radial-gradient(1px 1px at 40% 80%, #ffffff 100%, transparent), radial-gradient(1px 1px at 90% 85%, #ffffff 100%, transparent)",
          backgroundSize: "100% 100%",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.15em] text-white/90"
        >
          Tech <span className="text-primary text-glow">Stack</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-4 max-w-md text-center text-sm text-muted"
        >
          Grouped the way it sits in my CV — hover a tile.
        </motion.p>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {techCategories.map((cat, ci) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (ci % 3) * 0.08 }}
              className="rounded-xl border border-borderc/70 bg-card/40 p-4 sm:p-5 backdrop-blur-sm transition hover:border-primary/40"
            >
              <div className="flex items-center gap-2.5 text-primary">
                <i
                  className={`${cat.icon} text-lg drop-shadow-[0_0_8px_rgba(0,217,245,0.6)]`}
                />
                <h3 className="text-[0.8125rem] font-semibold uppercase tracking-wide">
                  {cat.label}
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-2.5">
                {cat.items.map((skill, i) => (
                  <TiltTile key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}