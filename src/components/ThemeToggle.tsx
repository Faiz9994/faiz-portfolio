"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { DARK_EYES_EVENT } from "@/components/DarkEyesTransition";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const switchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  if (!mounted) {
    return (
      <div className="h-10 w-10 rounded-full border-2 border-border bg-surface" />
    );
  }

  const isDark = resolvedTheme === "dark";

  const handleToggle = () => {
    if (switchTimerRef.current) {
      window.clearTimeout(switchTimerRef.current);
    }

    if (!isDark) {
      window.dispatchEvent(new Event(DARK_EYES_EVENT));
      switchTimerRef.current = window.setTimeout(() => {
        setTheme("dark");
      }, 250);
    } else {
      setTheme("light");
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-foreground/80 bg-surface text-lg font-bold leading-none text-foreground transition-colors hover:border-accent hover:text-accent"
    >
      {isDark ? "☀" : "☾"}
    </button>
  );
}