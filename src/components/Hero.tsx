"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/content";
import { TypingRole } from "./TypingRole";
import { AmbientGlow } from "./AmbientGlow";

const socials = [
  { href: "linkedin" as const, icon: "fa-brands fa-linkedin", label: "LinkedIn" },
  { href: "github" as const, icon: "fa-brands fa-github", label: "GitHub" },
  { href: "facebook" as const, icon: "fa-brands fa-facebook", label: "Facebook" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="bg-circuitry relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-10"
    >
      <AmbientGlow variant="mixed" className="left-[8%] top-[12%] h-[26rem] w-[26rem]" />
      <AmbientGlow variant="violet" className="right-[4%] bottom-[8%] h-[22rem] w-[22rem]" />

      <div className="relative z-[2] mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-2 text-center sm:text-left lg:order-1"
        >
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
            <span className="block text-2xl sm:text-4xl text-white/80">Hello.</span>
            {"I'm "}
            <span className="text-primary text-glow">{profile.name}</span>.
          </h1>

          <h2 className="mt-3 flex items-center justify-center text-base sm:text-xl lg:text-2xl font-normal text-body sm:justify-start">
            <TypingRole roles={profile.roles} />
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-body/80 sm:mx-0">
            {profile.tagline}
          </p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } },
            }}
            className="mt-6 flex items-center justify-center gap-5 sm:justify-start"
          >
            {socials.map((s) => (
              <motion.a
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}
                href={profile[s.href]}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="text-xl text-primary transition hover:-translate-y-1 hover:drop-shadow-[0_0_12px_rgba(0,217,245,0.9)]"
              >
                <i className={s.icon} />
              </motion.a>
            ))}
          </motion.div>

          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            href="#projects"
            className="animate-glowPulse mt-7 inline-block rounded-md bg-primary px-8 py-3.5 text-base font-semibold text-dark transition hover:-translate-y-0.5 hover:bg-primary-soft"
          >
            Explore Projects
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="order-1 mx-auto lg:order-2"
        >
          <div className="relative h-40 w-40 sm:h-64 sm:w-64 lg:h-72 lg:w-72 xl:h-80 xl:w-80 animate-float">
            <div className="absolute inset-0 animate-pulseGlow rounded-full border-[4px] border-primary" />
            <div className="absolute -inset-4 -z-10 rounded-full bg-primary/20 blur-2xl" />
            <div className="absolute inset-[5px] overflow-hidden rounded-full">
              <Image
                src="/images/profile.jpg"
                alt={profile.name}
                fill
                sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, (min-width: 640px) 256px, 160px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 z-[2] -translate-x-1/2 text-white/50 hover:text-primary"
      >
        <i className="fa-solid fa-chevron-down text-lg" />
      </motion.a>
    </section>
  );
}
