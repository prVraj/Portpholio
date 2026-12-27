import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

// Next.js adds noindex to this page by itself.
export const metadata: Metadata = { title: `Page not found | ${site.name}` };

export default function NotFound() {
  return (
    <div className="page">
      <main className="intro">
        <h1>This page doesn’t exist.</h1>
        <p>
          <Link href="/">Go home</Link>
        </p>
      </main>
    </div>
  );
}
