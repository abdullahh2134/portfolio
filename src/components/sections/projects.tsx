"use client";

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { m } from "framer-motion";

export function Projects() {
  return (
    <section id="projects" className="container mx-auto px-4 py-16">
      <m.h2 className="text-2xl sm:text-3xl font-semibold" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Projects</m.h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <m.div key={p.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <Card className="overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
            {p.image && (
              <div className="relative aspect-video">
                <Image src={p.image} alt={p.title} fill className="object-cover" />
              </div>
            )}
            <CardHeader>
              <CardTitle>{p.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Badge key={s} variant="secondary">
                    {s}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-3 text-sm">
                {p.github && (
                  <Link className="underline" href={p.github} target="_blank" rel="noreferrer">
                    GitHub
                  </Link>
                )}
                {p.demo && (
                  <Link className="underline" href={p.demo} target="_blank" rel="noreferrer">
                    Live Demo
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
          </m.div>
        ))}
      </div>
    </section>
  );
}


