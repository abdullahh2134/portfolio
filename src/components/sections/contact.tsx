"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { m } from "framer-motion";

export function Contact() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setStatus(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    setStatus(data.ok ? "Message sent!" : data.error || "Something went wrong");
  }

  return (
    <section id="contact" className="container mx-auto px-4 py-16">
      <m.h2 className="text-2xl sm:text-3xl font-semibold" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Contact</m.h2>
      <form action={onSubmit} className="mt-6 grid gap-4 max-w-xl">
        <Input name="name" placeholder="Your name" required />
        <Input type="email" name="email" placeholder="Email" required />
        <Textarea name="message" placeholder="Message" required rows={6} />
        <Button type="submit">Send</Button>
        {status && <p className="text-sm text-muted-foreground">{status}</p>}
      </form>
      <div className="mt-4 text-sm text-muted-foreground">
        Or email: <a className="underline" href="mailto:abdulbutt2134@gmail.com">abdulbutt2134@gmail.com</a>
      </div>
    </section>
  );
}


