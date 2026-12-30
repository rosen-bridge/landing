import { footerColumns } from "@/content/navigation";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">An open-source protocol for cross-chain asset transfers.</p>
        </div>
        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-semibold">{column.title}</h2>
            <ul className="mt-4 space-y-2">
              {column.items.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-muted hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="shell border-t border-line py-6 text-xs text-muted">
        © {new Date().getFullYear()} Rosen Bridge. All rights reserved.
      </p>
    </footer>
  );
}
