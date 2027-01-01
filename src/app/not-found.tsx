import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1280px] flex-col justify-center px-5 pt-24 sm:px-8 lg:px-12">
      <p className="mono-label text-accent">ERROR / 404</p>
      <h1 className="editorial-serif mt-4 text-[clamp(3rem,7vw,6rem)] leading-none text-paper">
        Nothing here<span className="text-accent">.</span>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
        The page or project you requested does not exist. Head back to the portfolio to browse
        verified work and contact details.
      </p>
      <Link
        href="/"
        className="focus-ring mono-label mt-8 inline-flex h-11 w-fit items-center gap-2 bg-accent px-5 font-medium text-ink transition-colors hover:bg-paper"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Return home
      </Link>
    </section>
  );
}
