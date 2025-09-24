"use client";

import { m } from "framer-motion";

export function About() {
  return (
    <section id="about" className="container mx-auto px-4 py-16">
      <m.h2 className="text-2xl sm:text-3xl font-semibold" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        About Me
      </m.h2>
      <m.p className="mt-4 text-muted-foreground max-w-3xl" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }}>
        I am a Computer Science graduate with hands-on industry experience. I enjoy building
        high-quality web and mobile applications, working across the stack with Next.js, React,
        Node.js, and cloud services. My interests include Web Development, AI/ML, and scalable
        backend systems.
      </m.p>
    </section>
  );
}


