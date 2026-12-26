"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Projects", href: "/#work" },
  { label: "About Me", href: "/#about" },
  { label: "Tech Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [time, setTime] = useState("17:57");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const istTime = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(istTime);
    };

    updateClock();
    const timer = setInterval(updateClock, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between px-6 lg:px-10">
        {/* Left: Brand Mark + Availability Pill */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-display text-xl tracking-wide text-foreground transition-opacity hover:opacity-80 sm:text-2xl"
          >
            FAIZ<span className="text-accent">.</span>DEV
          </Link>

          <span className="hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Available for opportunities &middot; IST
          </span>
        </div>

        {/* Center: Location & Live Time */}
        <div className="hidden font-mono text-[11px] text-muted xl:block">
          Roorkee, India &middot; {time} IST
        </div>

        {/* Right: Navigation Links + CTA */}
        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted transition-all duration-200 hover:bg-foreground hover:text-base hover:font-bold hover:text-surface"
              >
                {link.label}
              </Link>
            ))}
          </nav>
            <ThemeToggle/>
          <Link
            href="/#contact"
            className="rounded-full border border-foreground bg-surface px-4 py-1.5 text-xs font-medium text-foreground transition-all duration-200 hover:border-accent hover:bg-accent hover:text-surface sm:text-sm"
          >
            Let&apos;s Connect &#8599;
          </Link>
        </div>
      </div>
    </header>
  );
}