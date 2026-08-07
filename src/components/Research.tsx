"use client";

import { motion } from "framer-motion";
import { research, certifications, education } from "@/data/content";
import { AmbientGlow } from "./AmbientGlow";

export function Research() {
  return (
    <section id="research" className="section-padding relative overflow-hidden py-24 sm:py-28">
      <AmbientGlow variant="violet" className="left-[6%] bottom-0 h-[24rem] w-[24rem]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="section-heading relative mb-16 text-center text-3xl sm:text-4xl font-extrabold text-white"
        >
          Research &amp; Credentials
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="rounded-xl border border-borderc bg-card/60 p-6 sm:p-8 transition hover:border-primary/50 hover:bg-card hover:shadow-[0_0_30px_rgba(0,217,245,0.25)]"
        >
          <div className="flex flex-wrap items-center gap-3">
            <i className="fa-solid fa-flask text-xl text-primary drop-shadow-[0_0_10px_rgba(0,217,245,0.7)]" />
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-primary">
              {research.venue} · {research.date}
            </p>
          </div>
          <h3 className="mt-3 text-xl font-bold text-white">{research.title}</h3>
          <ul className="mt-4 space-y-2">
            {research.bullets.map((b) => (
              <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-body/80">
                <i className="fa-solid fa-circle-check mt-1 text-xs text-primary" />
                {b}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="rounded-xl border border-borderc bg-card/60 p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-[0_0_28px_rgba(0,217,245,0.28)]"
          >
            <div className="flex items-center gap-2.5 text-primary">
              <i className="fa-solid fa-certificate text-lg drop-shadow-[0_0_8px_rgba(0,217,245,0.6)]" />
              <h3 className="text-sm font-semibold uppercase tracking-wide">Certifications</h3>
            </div>
            <ul className="mt-4 space-y-4">
              {certifications.map((c) => (
                <li key={c.name}>
                  {c.link ? (
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-start justify-between gap-2"
                    >
                      <span>
                        <p className="text-[0.8125rem] font-medium text-white transition group-hover:text-primary">
                          {c.name}
                        </p>
                        <p className="text-[0.7812rem] text-muted">
                          {c.org} · {c.year}
                        </p>
                      </span>
                      <i className="fa-solid fa-arrow-up-right-from-square mt-1 shrink-0 text-[0.6875rem] text-muted transition group-hover:text-primary" />
                    </a>
                  ) : (
                    <>
                      <p className="text-[0.8125rem] font-medium text-white">{c.name}</p>
                      <p className="text-[0.7812rem] text-muted">
                        {c.org} · {c.year}
                      </p>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-xl border border-borderc bg-card/60 p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-[0_0_28px_rgba(0,217,245,0.28)]"
          >
            <div className="flex items-center gap-2.5 text-primary">
              <i className="fa-solid fa-graduation-cap text-lg drop-shadow-[0_0_8px_rgba(0,217,245,0.6)]" />
              <h3 className="text-sm font-semibold uppercase tracking-wide">Education</h3>
            </div>
            <ul className="mt-4 space-y-4">
              {education.map((e) => (
                <li key={e.degree}>
                  <p className="text-[0.8125rem] font-medium text-white">{e.degree}</p>
                  <p className="text-[0.7812rem] text-body/80">{e.school}</p>
                  <p className="text-[0.7812rem] text-muted">
                    {e.period} · {e.detail}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
