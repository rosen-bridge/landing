import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-accent text-ink hover:bg-sand",
  secondary: "border border-line text-cream hover:border-accent hover:text-accent",
};

export default function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
      {external && <ArrowUpRight aria-hidden className="size-4" />}
    </a>
  );
}
