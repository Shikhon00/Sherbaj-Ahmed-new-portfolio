"use client";

import { motion } from "framer-motion";
import { stats } from "@/data/content";
import { AmbientGlow } from "./AmbientGlow";

const highlights = [
  {
    icon: "fa-solid fa-layer-group",
    title: "Clean Architecture",
    text: "Backend systems structured for clarity, testability, and long-term maintainability.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Full-stack delivery",
    text: "Comfortable owning a feature end to end — from the database to the interface.",
  },
  {
    icon: "fa-solid fa-microchip",
    title: "Applied AI tooling",
    text: "Actively building with n8n, LangChain, LangGraph, and MCP servers.",
  },
];

export function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden py-24 sm:py-28">
      <AmbientGlow variant="cyan" className="left-1/2 top-0 h-[24rem] w-[24rem] -translate-x-1/2" />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="section-heading relative mb-16 text-center text-3xl sm:text-4xl font-extrabold text-white"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-3xl space-y-4 text-center text-[0.9375rem] leading-relaxed text-body/80"
        >
          <p>
            I&apos;m a full-stack developer who likes building the unglamorous parts well —
            consistent API contracts, clear error handling, and code that&apos;s still readable
            six months later. Most of my backend work leans on Node.js and Express.js, shaped by
            Clean Architecture principles and written in TypeScript.
          </p>
          <p>
            On the frontend I work mainly in React.js and Next.js, and I&apos;m currently pushing
            into applied AI development — wiring up automations in n8n, building agent flows with
            LangChain and LangGraph, and getting hands-on with MCP servers. Outside of shipped
            projects, I recently co-authored a research paper on cross-dataset brain tumor MRI
            classification.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-xl border border-borderc bg-card/60 px-4 py-5 text-center transition hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-[0_0_24px_rgba(0,217,245,0.25)]"
            >
              <div className="text-xl font-bold text-primary">{s.value}</div>
              <div className="mt-1 text-[0.6875rem] uppercase tracking-wide text-muted">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-borderc bg-card/40 p-6 text-center transition hover:-translate-y-1.5 hover:border-primary/50 hover:bg-card hover:shadow-[0_0_30px_rgba(0,217,245,0.3)]"
            >
              <i className={`${h.icon} mb-3 text-2xl text-primary drop-shadow-[0_0_10px_rgba(0,217,245,0.6)]`} />
              <h3 className="text-base font-semibold text-white">{h.title}</h3>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{h.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
