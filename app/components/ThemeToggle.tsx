"use client";

import React, { useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "gisele-laser-theme";

function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.style.colorScheme = "light";
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      applyTheme(saved);
      return;
    }

    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial: ThemeMode = prefersDark ? "dark" : "light";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  const handleToggle = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  };

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Alternar modo noturno"
        className="rounded-full border border-[#d8cabd] dark:border-[#3b332e] px-3 py-1.5 text-xs font-medium text-[#2d241e] dark:text-[#f3ebe3]"
      >
        Tema
      </button>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isDark}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo noturno"}
      title={isDark ? "Mudar para modo claro" : "Mudar para modo noturno"}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#d8cabd] bg-[#fffdf9] px-3 py-1.5 text-xs font-semibold text-[#2d241e] hover:border-[#b57c6a] transition cursor-pointer dark:border-[#473c35] dark:bg-[#1e1916] dark:text-[#f5ede4] dark:hover:border-[#d49a87]"
    >
      <span aria-hidden="true">{isDark ? "☀️" : "🌙"}</span>
      <span>{isDark ? "Claro" : "Noturno"}</span>
    </button>
  );
}