"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { journey } from "@/data/content";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 25%", "end 75%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });
  const torchTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative py-24 sm:py-28 bg-dark-alt/60 overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full opacity-35 blur-[120px] animate-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(0,217,245,0.6) 0%, rgba(139,45,255,0.35) 55%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-20 text-center"
        >
          <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="inline-block h-px w-6 bg-primary" /> The Journey
            <span className="inline-block h-px w-6 bg-primary" />
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.1] text-white">
            From fundamentals to full-stack.
          </h2>
        </motion.div>

        <div ref={ref} className="relative">
          {/* static, dim center line — left on mobile, center on sm+ */}
          <div className="absolute left-[0.9375rem] top-1 bottom-1 w-px bg-borderc sm:left-1/2 sm:-translate-x-1/2" />

          {/* traveling torch — only this point glows */}
          <motion.div
            style={{ top: torchTop }}
            className="pointer-events-none absolute left-[0.9375rem] z-10 -translate-x-1/2 -translate-y-1/2 sm:left-1/2"
          >
            <div
              className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,217,245,0.55) 0%, transparent 70%)",
              }}
            />
            <span className="relative flex h-3.5 w-3.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-primary shadow-[0_0_26px_8px_rgba(0,217,245,0.95)]" />
            </span>
          </motion.div>

          <div className="space-y-10 sm:space-y-14">
            {journey.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial="dim"
                  whileInView="lit"
                  viewport={{ once: true, margin: "-90px" }}
                  className="grid grid-cols-[1.875rem_1fr] items-start gap-x-4 sm:grid-cols-[1fr_2.5rem_1fr] sm:gap-x-2"
                >
                  {/* left slot — hidden on mobile, shown on sm+ */}
                  <div className="hidden sm:block sm:text-right">
                    {isLeft && <JourneyContent item={item} align="right" />}
                  </div>

                  {/* center dot, aligned to the line */}
                  <div className="flex justify-center pt-1.5 sm:justify-center">
                    <motion.span
                      variants={{
                        dim: {
                          backgroundColor: "#06060a",
                          boxShadow: "0 0 0 rgba(0,217,245,0)",
                        },
                        lit: {
                          backgroundColor: "#00d9f5",
                          boxShadow: "0 0 22px 6px rgba(0,217,245,0.9)",
                        },
                      }}
                      transition={{ duration: 0.5 }}
                      className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-primary"
                    />
                  </div>

                  {/* right slot — always shown on mobile, only for right-side items on sm+ */}
                  <div className={isLeft ? "sm:hidden" : ""}>
                    <JourneyContent item={item} align="left" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneyContent({
  item,
  align,
}: {
  item: (typeof journey)[number];
  align: "left" | "right";
}) {
  return (
    <div className={align === "right" ? "flex flex-col items-end" : "flex flex-col items-start"}>
      <span className="inline-block rounded border border-primary/40 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-primary">
        {item.tag}
      </span>
      <motion.h3
        variants={{
          dim: { color: "#4a4c62", textShadow: "0 0 0 rgba(0,217,245,0)" },
          lit: { color: "#ffffff", textShadow: "0 0 20px rgba(0,217,245,0.55)" },
        }}
        transition={{ duration: 0.6 }}
        className="mt-2.5 text-base sm:text-lg font-semibold"
      >
        {item.title}
      </motion.h3>
      <motion.p
        variants={{
          dim: { opacity: 0.35 },
          lit: { opacity: 1 },
        }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className={`mt-2 max-w-xs sm:max-w-sm text-[0.8125rem] leading-relaxed text-muted ${
          align === "right" ? "text-right" : "text-left"
        }`}
      >
        {item.description}
      </motion.p>
    </div>
  );
}
