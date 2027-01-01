"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }
    const ids = site.nav.map((item) => item.href.replace("/#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-[var(--hairline)] bg-ink/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="focus-ring group flex items-center gap-2.5"
          aria-label={`${site.name} — home`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-mono text-lg font-medium tracking-tight text-paper">
            NU<span className="text-accent">.</span>
          </span>
          <span className="mono-label hidden border-l border-[var(--hairline)] pl-2.5 text-faint sm:inline">
            {site.shortName} / DEV
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {site.nav.map((item) => {
            const id = item.href.replace("/#", "");
            const isActive = pathname === "/" && activeSection === id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-ring mono-label transition-colors ${
                  isActive ? "text-accent" : "text-muted hover:text-paper"
                }`}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring mono-label flex items-center gap-1.5 text-muted transition-colors hover:text-paper"
            aria-label="GitHub profile (opens in a new tab)"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <Link
            href="/#contact"
            className="focus-ring mono-label inline-flex items-center gap-2 border border-accent/45 bg-accent/10 px-4 py-2.5 text-accent transition-colors hover:bg-accent hover:text-ink"
          >
            Contact <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-10 w-10 items-center justify-center border border-[var(--hairline)] text-paper lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[var(--hairline)] bg-ink px-5 pb-8 pt-4 lg:hidden"
        >
          <ul className="divide-y divide-[var(--hairline)]">
            {site.nav.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="focus-ring flex items-center justify-between py-4 text-lg font-medium text-paper"
                >
                  <span>{item.label}</span>
                  <span className="mono-label text-faint">0{index + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mono-label inline-flex items-center gap-1.5 border border-[var(--hairline-strong)] px-4 py-3 text-paper"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="focus-ring mono-label inline-flex items-center gap-1.5 border border-accent/45 bg-accent/10 px-4 py-3 text-accent"
            >
              Email <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
