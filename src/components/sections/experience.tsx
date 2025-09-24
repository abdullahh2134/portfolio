"use client";

import { experiences } from "@/data/experience";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { m } from "framer-motion";

export function Experience() {
  return (
    <section id="experience" className="container mx-auto px-4 py-16">
      <m.h2 className="text-2xl sm:text-3xl font-semibold" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Experience</m.h2>
      <div className="mt-8 grid gap-6">
        {experiences.map((e) => (
          <m.div key={e.company} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <Card>
            <CardHeader>
              <CardTitle>
                {e.role} · {e.company}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {e.start} – {e.end}
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-1 text-sm">
                {e.achievements.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          </m.div>
        ))}
      </div>
    </section>
  );
}


