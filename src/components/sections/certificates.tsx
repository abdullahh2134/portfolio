"use client";

import { m } from "framer-motion";

export function Certificates() {
  return (
    <section id="certificates" className="container mx-auto px-4 py-16">
      <m.h2 className="text-2xl sm:text-3xl font-semibold" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        Certificates & Achievements
      </m.h2>
      <m.p className="mt-4 text-muted-foreground" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }}>
        Showcase AI/ML, Cloud, and Web Development certifications, plus notable awards.
      </m.p>
    </section>
  );
}


