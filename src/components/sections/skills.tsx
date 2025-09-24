"use client";

import { skills } from "@/data/skills";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { m } from "framer-motion";

export function Skills() {
  return (
    <section id="skills" className="container mx-auto px-4 py-16">
      <m.h2 initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl sm:text-3xl font-semibold">Skills</m.h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {Object.entries(skills).map(([category, items]) => (
          <m.div key={category} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <Card>
            <CardHeader>
              <CardTitle className="capitalize">{category}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((s) => (
                <div key={s.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{s.name}</span>
                    <span className="text-muted-foreground">{s.level}%</span>
                  </div>
                  <Progress value={s.level} />
                </div>
              ))}
            </CardContent>
          </Card>
          </m.div>
        ))}
      </div>
    </section>
  );
}


