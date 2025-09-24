import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t py-6 text-sm text-muted-foreground">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <div className="flex items-center gap-4">
          <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
            GitHub
          </Link>
          <Link href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </Link>
          <Link href={siteConfig.links.twitter} target="_blank" rel="noreferrer">
            Twitter
          </Link>
        </div>
      </div>
    </footer>
  );
}


