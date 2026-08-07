"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data/content";
import { AmbientGlow } from "./AmbientGlow";

export function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden py-24 sm:py-28 bg-dark-alt/60">
      <AmbientGlow variant="cyan" className="right-[10%] top-10 h-[26rem] w-[26rem]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="section-heading relative mb-16 text-center text-3xl sm:text-4xl font-extrabold text-white"
        >
          My Projects
        </motion.h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex flex-col justify-between rounded-xl border border-borderc bg-card/70 p-5 sm:p-7 shadow-[0_5px_20px_rgba(0,0,0,0.2)] transition hover:-translate-y-2 hover:border-primary/60 hover:bg-card hover:shadow-[0_18px_50px_rgba(0,217,245,0.4)]"
            >
              {/* whole-card stretched link to the case detail page */}
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`View ${project.name} details`}
                className="absolute inset-0 z-0 rounded-xl"
              />

              <div className="relative z-[1] pointer-events-none">
                <p className="text-3xl font-black text-primary/15 transition group-hover:text-primary/30">
                  {(i + 1).toString().padStart(2, "0")}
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
