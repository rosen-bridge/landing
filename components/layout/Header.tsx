"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { links } from "@/content/links";
import { navigation } from "@/content/navigation";
import ButtonLink from "../ui/Button";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? "" : current));
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const sectionIds = navigation.map((item) => item.id);

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navLinks = navigation.map((item) => (
    <li key={item.id}>
      <a
        href={`#${item.id}`}
        onClick={() => setOpen(false)}
        aria-current={active === item.id ? "true" : undefined}
        className="block py-2 text-sm text-muted transition-colors hover:text-cream aria-[current]:text-accent"
      >
        {item.label}
      </a>
    </li>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-line/60 bg-ink/85 backdrop-blur">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-4">
        <Logo compact />
        <ul className="hidden items-center gap-8 lg:flex">{navLinks}</ul>
        <div className="flex items-center gap-3">
          <a href={links.docs} className="hidden text-sm text-muted hover:text-cream sm:block">
            Docs
          </a>
          <ThemeToggle />
          <ButtonLink href={links.app} className="whitespace-nowrap !px-4 !py-2">
            Launch app
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-lg border border-line p-2 lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="shell max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line py-3 lg:hidden">
          {navLinks}
          <li>
            <a href={links.docs} className="block py-2 text-sm text-muted sm:hidden">
              Docs
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
