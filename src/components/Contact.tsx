"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/content";
import { AmbientGlow } from "./AmbientGlow";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${values.name || "a visitor"}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden py-24 sm:py-28 bg-dark-alt/60">
      <AmbientGlow variant="mixed" className="left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="section-heading relative mb-6 text-center text-3xl sm:text-4xl font-extrabold text-white"
        >
          Get In Touch
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-14 max-w-xl text-center text-sm text-body/80"
        >
          Have a project in mind or just want to chat? Feel free to reach out!
        </motion.p>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-3"
          >
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-lg border border-borderc bg-card/60 px-4 py-3.5 text-[0.8125rem] text-body transition hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-[0_0_20px_rgba(0,217,245,0.3)]"
            >
              <i className="fa-solid fa-envelope text-primary" /> {profile.email}
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="flex items-center gap-3 rounded-lg border border-borderc bg-card/60 px-4 py-3.5 text-[0.8125rem] text-body transition hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-[0_0_20px_rgba(0,217,245,0.3)]"
            >
              <i className="fa-solid fa-phone text-primary" /> {profile.phone}
            </a>
            <div className="flex items-center gap-3 rounded-lg border border-borderc bg-card/60 px-4 py-3.5 text-[0.8125rem] text-body">
              <i className="fa-solid fa-location-dot text-primary" /> {profile.location}
            </div>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="text-xl text-primary transition hover:-translate-y-1"
              >
                <i className="fa-brands fa-github" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-xl text-primary transition hover:-translate-y-1"
              >
                <i className="fa-brands fa-linkedin" />
              </a>
              <a
                href={profile.facebook}
                target="_blank"
                rel="noreferrer"
                className="text-xl text-primary transition hover:-translate-y-1"
              >
                <i className="fa-brands fa-facebook" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 rounded-xl border border-borderc bg-card/60 p-10 text-center">
                <i className="fa-solid fa-circle-check text-3xl text-primary" />
                <p className="text-[0.875rem] text-body">
                  Your mail app should now be open to finish sending.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="text-[0.8125rem] font-medium text-primary hover:text-primary-soft"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  required
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  placeholder="Your Name"
                  className="w-full rounded-md border border-borderc bg-card px-4 py-3.5 text-[0.8125rem] text-body placeholder:text-muted transition focus:border-primary focus:bg-card-hover focus:shadow-[0_0_0_3px_rgba(0,217,245,0.25)]"
                />
                <input
                  required
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  placeholder="Your Email"
                  className="w-full rounded-md border border-borderc bg-card px-4 py-3.5 text-[0.8125rem] text-body placeholder:text-muted transition focus:border-primary focus:bg-card-hover focus:shadow-[0_0_0_3px_rgba(0,217,245,0.25)]"
                />
                <textarea
                  required
                  rows={5}
                  value={values.message}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  placeholder="Your Message"
                  className="w-full resize-none rounded-md border border-borderc bg-card px-4 py-3.5 text-[0.8125rem] text-body placeholder:text-muted transition focus:border-primary focus:bg-card-hover focus:shadow-[0_0_0_3px_rgba(0,217,245,0.25)]"
                />
                <button
                  type="submit"
                  className="animate-glowPulse w-full rounded-md bg-primary px-8 py-3.5 text-sm font-semibold text-dark transition hover:-translate-y-0.5 hover:bg-primary-soft sm:w-auto sm:py-3"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
