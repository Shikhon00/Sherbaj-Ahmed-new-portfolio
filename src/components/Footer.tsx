"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/content";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border-t border-borderc bg-dark-deep px-6 py-8 text-center"
    >
      <p className="text-[0.75rem] text-muted">
        &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </motion.footer>
  );
}
