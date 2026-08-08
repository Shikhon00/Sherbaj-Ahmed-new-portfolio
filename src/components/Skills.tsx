"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import type { MouseEvent } from "react";
import { techCategories, type SkillItem, type SkillCategory } from "@/data/content";

/* ── deterministic "proficiency" value (70–99) so it feels real ── */
function levelFor(category: SkillCategory, catIndex: number) {
  return 70 + ((catIndex * 13 + category.items.length * 5) % 30);
}

/* ── count-up number that starts when scrolled into view ── */
function useCountUp(target: number) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const duration = 1100;
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setValue(Math.round(p * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return { value, ref };
}

/* ── scroll-linked parallax glow orbs ── */
function ParallaxOrb({
  scrollYProgress,
  className,
  from,
  to,
}: {
  scrollYProgress: any;
  className?: string;
  from: number;
  to: number;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.45, 0.2]);
  return (
    <motion.div
      style={{ y, opacity }}
      className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`}
    />
  );
}

/* ── animated SVG wave divider ── */
function WaveDivider() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-20 overflow-hidden">
      <svg viewBox="0 0 1440 80" fill="none" className="h-full w-full" preserveAspectRatio="none">
        <motion.path
          d="M0,45 C240,75 480,15 720,45 C960,75 1200,15 1440,45"
          stroke="#00d9f5"
          strokeOpacity="0.35"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
        <motion.path
          d="M0,60 C240,90 480,30 720,60 C960,90 1200,30 1440,60"
          stroke="#00d9f5"
          strokeOpacity="0.15"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.6, ease: "easeInOut", delay: 0.25 }}
        />
      </svg>
    </div>
  );
}

/* ── continuously scrolling marquee of every tech ── */
function MarqueeRow({ direction = 1 }: { direction?: 1 | -1 }) {
  const allSkills = techCategories.flatMap((cat) =>
    cat.items.map((i) => i.name)
  );
  const loop = [...allSkills, ...allSkills];

  return (
    <div className="relative overflow-hidden py-2">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-dark to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-dark to-transparent sm:w-24" />

      <motion.div
        className="flex w-max items-center whitespace-nowrap"
        animate={{ x: direction === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {loop.map((name, i) => (
          <span key={`${name}-${i}`} className="flex items-center">
            <span className="px-4 text-xs font-medium uppercase tracking-widest text-muted/70 transition-colors hover:text-primary">
              {name}
            </span>
            <motion.span
              className="text-[0.4rem]"
              style={{ color: "rgba(0,217,245,0.5)" }}
              animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: (i % 7) * 0.15 }}
            >
              ◆
            </motion.span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ── floating skill particles with scroll parallax ── */
function SkillParticles({ progress }: { progress: any }) {
  const ref = useRef<HTMLDivElement>(null);
  const [dots, setDots] = useState<
    { id: number; x: number; y: number; size: number; delay: number; duration: number }[]
  >([]);

  useEffect(() => {
    const arr = Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3.5 + 1.5,
      delay: Math.random() * 6,
      duration: Math.random() * 8 + 5,
    }));
    setDots(arr);
  }, []);

  const y = useTransform(progress, [0, 1], [0, -80]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d) => (
        <motion.div
          key={d.id}
          className="absolute rounded-full"
          style={{
            width: d.size,
            height: d.size,
            left: `${d.x}%`,
            top: `${d.y}%`,
            y,
            background: "radial-gradient(circle, #00d9f5, transparent)",
            boxShadow: "0 0 12px rgba(0,217,245,0.8)",
          }}
          animate={{
            y: [0, -25, 0, 10, 0],
            x: [0, 10, -8, 5, 0],
            opacity: [0.1, 0.7, 0.4, 0.8, 0.1],
            scale: [1, 1.5, 0.8, 1.2, 1],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ── skill badge with entrance, idle bob + hover shine ── */
function SkillBadge({ skill, index, color }: { skill: SkillItem; index: number; color: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.3, y: 24, rotate: -8 }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{
        type: "spring",
        stiffness: 240,
        damping: 15,
        delay: index * 0.05,
      }}
      whileHover={{ scale: 1.14, y: -5, rotate: 2 }}
      whileTap={{ scale: 0.92 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative cursor-default"
    >
      <motion.div
        animate={{ y: [0, -2, 0] }}
        transition={{
          duration: 2.2 + (index % 4) * 0.3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
        className="relative flex items-center gap-2 overflow-hidden rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-sm"
        style={{
          borderColor: `${color}40`,
          background: `linear-gradient(135deg, ${color}14, ${color}04)`,
        }}
      >
        {/* hover glow ring */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ boxShadow: `0 0 22px ${color}80, inset 0 0 22px ${color}25` }}
        />
        {/* shine sweep on hover */}
        <motion.div
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
          style={{
            background: `linear-gradient(105deg, transparent 0%, ${color}35 50%, transparent 100%)`,
          }}
          initial={{ x: "-150%" }}
          animate={{ x: hovered ? "350%" : "-150%" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
        <span className="relative z-[1]">{skill.name}</span>
      </motion.div>
    </motion.div>
  );
}

/* ── category card with 3D tilt, corners, glow, progress ── */
function CategoryCard({ category, index: catIndex }: { category: SkillCategory; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D tilt springs
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const rotateX = useSpring(useTransform(cursorY, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(cursorX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 15,
  });
  // light-follow springs
  const lightX = useSpring(
    useTransform(cursorX, [-0.5, 0.5], [-60, 60]),
    { stiffness: 80, damping: 25 }
  );
  const lightY = useSpring(
    useTransform(cursorY, [-0.5, 0.5], [-60, 60]),
    { stiffness: 80, damping: 25 }
  );

  // Use only the theme's primary accent — cyan (#00d9f5)
  const color = "#00d9f5";
  const accentSecondary = "#00d9f5";

  const handleMouse = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    cursorX.set(nx);
    cursorY.set(ny);
    setIsHovered(true);
  };

  const handleLeave = () => {
    cursorX.set(0);
    cursorY.set(0);
    setIsHovered(false);
  };

  const isLeft = catIndex % 3 === 0;
  const level = levelFor(category, catIndex);
  const { value: count, ref: countRef } = useCountUp(category.items.length);

  const corners = [
    "top-0 left-0 border-t-2 border-l-2",
    "top-0 right-0 border-t-2 border-r-2",
    "bottom-0 left-0 border-b-2 border-l-2",
    "bottom-0 right-0 border-b-2 border-r-2",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -60 : 60, y: 30 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        type: "spring",
        stiffness: 70,
        damping: 15,
        delay: (catIndex % 3) * 0.1,
      }}
      ref={cardRef}
      onMouseMove={handleMouse}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
        borderColor: `${color}30`,
        background: `linear-gradient(145deg, ${color}0c, ${color}02)`,
      }}
      className="group relative overflow-hidden rounded-2xl border p-5 sm:p-6 transition-shadow duration-500"
    >
      {/* ambient breathing glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        animate={{
          boxShadow: [
            `0 0 20px ${color}08`,
            `0 0 45px ${color}25`,
            `0 0 20px ${color}08`,
          ],
        }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: catIndex * 0.5 }}
      />

      {/* cursor-tracked light */}
      <motion.div
        className="pointer-events-none absolute -inset-24 rounded-full blur-3xl"
        style={{
          x: lightX,
          y: lightY,
          opacity: isHovered ? 0.65 : 0.12,
          background: `radial-gradient(circle at 50% 50%, ${color}35, transparent 70%)`,
        }}
      />

      {/* shine sweep on hover */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 w-36 -skew-x-12"
        style={{
          left: "-40%",
          background: `linear-gradient(105deg, transparent 0%, ${color}22 45%, transparent 100%)`,
        }}
        animate={{ left: isHovered ? "130%" : "-40%" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      {/* progressive top border */}
      <motion.div
        className="absolute left-0 right-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${color}80, transparent)` }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: catIndex * 0.1 + 0.2 }}
      />

      {/* corner brackets */}
      {corners.map((pos, i) => (
        <motion.span
          key={pos}
          className={`pointer-events-none absolute h-4 w-4 ${pos}`}
          style={{ borderColor: `${color}90` }}
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.5 + i * 0.08 }}
        />
      ))}

      {/* category header */}
      <div className="relative z-[2] flex items-center gap-3" style={{ transform: "translateZ(30px)" }}>
        <motion.div
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: catIndex * 0.1 + 0.25 }}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-base"
          style={{
            background: `linear-gradient(135deg, ${color}1c, ${accentSecondary}12)`,
            color,
            boxShadow: `0 0 24px ${color}25`,
          }}
        >
          <motion.i
            className={category.icon}
            animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: catIndex * 0.3 }}
          />
        </motion.div>
        <div>
          <motion.h3
            className="text-sm font-bold uppercase tracking-wider text-white"
            whileHover={{ letterSpacing: "0.12em" }}
            transition={{ duration: 0.3 }}
          >
            {category.label}
          </motion.h3>
          <p className="text-[0.65rem] text-muted">
            <span ref={countRef}>{count}</span> technologies
          </p>
        </div>

        {/* corner accent line */}
        <motion.div
          className="ml-auto h-0.5 w-12 rounded-full opacity-40"
          style={{
            background: `linear-gradient(90deg, ${color}, ${accentSecondary}88, transparent)`,
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: catIndex * 0.1 + 0.4 }}
        />
      </div>

      {/* skill badges */}
      <div className="relative z-[2] mt-5 flex flex-wrap gap-2" style={{ transform: "translateZ(15px)" }}>
        {category.items.map((skill, i) => (
          <SkillBadge key={skill.name} skill={skill} index={i} color={color} />
        ))}
      </div>

      {/* animated proficiency bar */}
      <div className="relative z-[2] mt-5 flex items-center gap-2" style={{ transform: "translateZ(20px)" }}>
        <motion.div className="h-1.5 flex-1 overflow-hidden rounded-full bg-borderc/40">
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${color}, ${accentSecondary})` }}
            initial={{ width: "0%" }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 1.3, ease: "easeOut", delay: catIndex * 0.1 + 0.5 }}
          />
        </motion.div>
        <motion.span
          className="text-[0.65rem] font-semibold uppercase tracking-wider"
          style={{ color }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: catIndex * 0.1 + 0.9 }}
        >
          {level}%
        </motion.span>
      </div>
    </motion.div>
  );
}

/* ── main section ── */
export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.15, 0.4, 0.4, 0.15]);
  const headingY = useTransform(scrollYProgress, [0, 0.2], [40, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  const headingWords = ["Tech", "Stack"];
  const wordVariants = {
    hidden: { opacity: 0, y: 30, rotateX: 90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: 0.1 + i * 0.12,
        type: "spring" as const,
        stiffness: 120,
        damping: 12,
      },
    }),
  };

  const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 70, damping: 15 },
    },
  };

  return (
    <section id="skills" ref={sectionRef} className="relative overflow-hidden py-24 sm:py-28">
      <WaveDivider />

      {/* background orbs with scroll-linked motion */}
      <motion.div
        style={{ y: bgY, opacity: bgOpacity }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[45rem] w-[45rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(0,217,245,0.35) 0%, rgba(0,217,245,0.12) 60%, transparent 75%)",
          }}
        />
      </motion.div>

      <ParallaxOrb
        scrollYProgress={scrollYProgress}
        from={60}
        to={-60}
        className="right-[5%] top-[15%] h-[20rem] w-[20rem] bg-primary/20"
      />
      <ParallaxOrb
        scrollYProgress={scrollYProgress}
        from={-40}
        to={40}
        className="left-[3%] bottom-[15%] h-[18rem] w-[18rem] bg-primary/25"
      />

      <SkillParticles progress={scrollYProgress} />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* heading with orbit ring + flip-in words */}
        <motion.div style={{ y: headingY, opacity: headingOpacity }} className="relative text-center">
          {/* orbiting decoration ring behind heading */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,217,245,1)]" />
            <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_8px_rgba(0,217,245,0.8)]" />
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 text-[0.5rem] text-primary/60">
              ✦
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.35em" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-[1] mb-3 inline-block border-b border-primary/30 pb-2 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-primary"
          >
            Tools & Technologies
          </motion.p>

          <h2
            className="relative z-[1] mt-3 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl"
            style={{ perspective: 500 }}
          >
            {headingWords.map((word, i) => (
              <motion.span
                key={word}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`mr-3 inline-block ${i === 1 ? "text-primary text-glow" : ""}`}
              >
                {word}
              </motion.span>
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative z-[1] mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted"
          >
            The languages, frameworks, and tools I work with — grouped by domain.
          </motion.p>
        </motion.div>

        {/* marquee strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-[1] mt-10"
        >
          <MarqueeRow direction={1} />
        </motion.div>

        {/* category quick-nav pills with staggered entrance */}
        <motion.div
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.35 } },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-[1] mt-8 flex flex-wrap justify-center gap-2"
        >
          {techCategories.map((cat) => (
            <motion.button
              key={cat.key}
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.8 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                setActiveTab(activeTab === cat.key ? null : cat.key);
                document
                  .getElementById(`skill-cat-${cat.key}`)
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className={`rounded-full border px-3.5 py-1.5 text-[0.68rem] font-medium uppercase tracking-wider transition-all duration-300 ${
                activeTab === cat.key
                  ? "border-primary bg-primary/15 text-primary shadow-[0_0_20px_rgba(0,217,245,0.35)]"
                  : "border-borderc/60 text-muted hover:border-primary/40 hover:text-white hover:shadow-[0_0_12px_rgba(0,217,245,0.15)]"
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* category cards container */}
        <motion.div
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          className="relative z-[1] mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {techCategories.map((cat, i) => (
            <motion.div key={cat.key} variants={itemVariants} id={`skill-cat-${cat.key}`}>
              <CategoryCard category={cat} index={i} />
            </motion.div>
          ))}
        </motion.div>

        {/* reversed marquee strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-[1] mt-12"
        >
          <MarqueeRow direction={-1} />
        </motion.div>

        {/* floating rotating decorative rings */}
        <motion.div
          className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full border border-primary/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary/80 shadow-[0_0_10px_rgba(0,217,245,0.9)]" />
        </motion.div>
        <motion.div
          className="pointer-events-none absolute -left-10 top-1/3 h-24 w-24 rounded-full border border-primary/15"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-primary/80 shadow-[0_0_8px_rgba(0,217,245,0.8)]" />
        </motion.div>
      </div>
    </section>
  );
}