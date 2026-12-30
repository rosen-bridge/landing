"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export default function ThemeToggle() {
  return (
    <button
      type="button"
      data-theme-toggle
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      className="rounded-lg border border-line p-2 hover:border-accent"
    >
      <Sun aria-hidden className="size-5 light:hidden" />
      <Moon aria-hidden className="hidden size-5 light:block" />
    </button>
  );
}
