"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { projects } from "@/data/content";
import { AmbientGlow } from "./AmbientGlow";

/* ── single project card ── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  return (
    <div className="group relative flex w-[78vw] max-w-[22rem] shrink-0 flex-col justify-between rounded-2xl border border-borderc bg-card/70 p-5 sm:p-7 shadow-[0_5px_20px_rgba(0,0,0,0.25)] transition hover:-translate-y-2 hover:border-primary/60 hover:bg-card hover:shadow-[0_18px_50px_rgba(0,217,245,0.4)]">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.name} details`}
        className="absolute inset-0 z-0 rounded-2xl"
      />

      <div className="relative z-[1] pointer-events-none">
        <p className="text-3xl font-black text-primary/15 transition group-hover:text-primary/30">
          {(index + 1).toString().padStart(2, "0")}
        </p>
        <p className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-wide text-primary">
          {project.tagline}
        </p>
        <h3 className="mt-2 text-2xl font-extrabold text-white transition group-hover:text-glow">
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-body/80">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-borderc bg-dark-alt/70 px-2.5 py-1 text-[0.6875rem] text-muted"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-[2] mt-6 flex flex-wrap items-center gap-3">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-[0.75rem] font-semibold text-dark transition hover:bg-primary-soft hover:shadow-[0_0_16px_rgba(0,217,245,0.6)]"
          >
            <i className="fa-solid fa-arrow-up-right-from-square" /> Live Link
          </a>
        )}
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 rounded-md border border-borderc px-3.5 py-2 text-[0.75rem] font-semibold text-body transition hover:border-primary hover:text-primary hover:shadow-[0_0_16px_rgba(0,217,245,0.35)]"
        >
          <i className="fa-solid fa-code" /> Source Code
        </a>
      </div>
    </div>
  );
}

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Horizontal position driven by wheel events over the carousel
  const x = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 120, damping: 20, restDelta: 0.001 });

  // Free-running offset — grows/shrinks without clamping so the strip
  // just keeps moving in the direction you scroll.
  const offsetRef = useRef(0);
  const [activeLabel, setActiveLabel] = useState(projects[0].name);

  // Many copies so there's always enough runway in both directions.
  const loop = [
    ...projects,
    ...projects,
    ...projects,
    ...projects,
    ...projects,
    ...projects,
    ...projects,
  ];

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();

      // Measure the exact card-to-card distance (includes the gap)
      const cards = trackRef.current?.querySelectorAll("[data-card]");
      if (!cards || cards.length < 2) return;
      const c0 = cards[0].getBoundingClientRect().left;
      const c1 = cards[1].getBoundingClientRect().left;
      const step = c1 - c0;
      if (step <= 0) return;

      // One full cycle = all 3 projects
      const cycle = projects.length * step;

      // Move freely in the scroll direction (down = left, up = right)
      offsetRef.current += e.deltaY;

      // Keep the offset within the duplicated region so the strip never
      // runs out. When it crosses the boundary, wrap back by exactly one
      // cycle (3 cards) — since the cards are pixel-identical every cycle,
      // the jump() is completely invisible.
      const maxOffset = (loop.length - projects.length) * step;
      if (offsetRef.current > maxOffset) {
        offsetRef.current -= cycle;
        smoothX.jump(-offsetRef.current);
        x.set(-offsetRef.current);
      } else if (offsetRef.current < 0) {
        offsetRef.current += cycle;
        smoothX.jump(-offsetRef.current);
        x.set(-offsetRef.current);
      } else {
        // Normal case: let the spring smoothly follow the wheel
        x.set(-offsetRef.current);
      }

      // Compute which project is nominally centered, wrapping for the label
      const centerIdx =
        Math.round(offsetRef.current / step) % projects.length;
      setActiveLabel(
        projects[((centerIdx % projects.length) + projects.length) % projects.length].name
      );
    },
    [x, smoothX, loop.length]
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden py-24 sm:py-28 bg-dark-alt/60"
    >
      <AmbientGlow variant="cyan" className="right-[10%] top-10 h-[26rem] w-[26rem]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="section-heading relative mb-4 text-center text-3xl sm:text-4xl font-extrabold text-white"
        >
          My Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-12 max-w-md text-center text-sm text-muted"
        >
          Hover over the projects and scroll to spin through them.
        </motion.p>
      </div>

      <div ref={trackRef} className="relative cursor-grab active:cursor-grabbing">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-dark-alt to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-dark-alt to-transparent sm:w-32" />

        <motion.div
          style={{ x: smoothX }}
          className="flex w-max items-center gap-6 px-[10vw] sm:gap-10"
        >
          {loop.map((project, i) => (
            <div key={`${project.slug}-${i}`} data-card>
              <ProjectCard project={project} index={i % projects.length} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex flex-col items-center gap-2"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted">
          Now viewing
        </span>
        <span className="text-lg font-bold text-primary text-glow">{activeLabel}</span>
        <span className="mt-2 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted">
          <i className="fa-solid fa-mouse" /> Scroll over the cards
        </span>
      </motion.div> */}
    </section>
  );
}