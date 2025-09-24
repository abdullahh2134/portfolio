"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const roles = [
    "Full-Stack Developer",
    "React Specialist",
    "AI Enthusiast",
    "Problem Solver",
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="home" className="container mx-auto px-4 py-20 sm:py-28">
      <div className="bg-gradient-noise absolute inset-0 -z-10" />
      <div className="max-w-3xl relative">
        <m.h1
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-bold tracking-tight"
        >
          Abdullah
        </m.h1>
        <m.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-3 text-lg text-muted-foreground"
        >
          Computer Science Graduate | Software Engineer | Problem Solver
        </m.p>
        <m.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-6 text-muted-foreground h-6 sm:h-7 inline-flex items-center"
          style={{ willChange: "transform, opacity" }}
        >
          <AnimatePresence mode="wait">
            <m.span
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {roles[idx]}
            </m.span>
          </AnimatePresence>
        </m.p>
        <div className="mt-8 flex gap-3">
          <Button asChild>
            <a href="#contact">Hire Me</a>
          </Button>
          <Button asChild variant="outline">
            <a href="/Muhammad%20Abdullah%20CV.pdf" download>
              Download Resume
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}


