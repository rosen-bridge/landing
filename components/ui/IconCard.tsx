import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Card from "./Card";

export default function IconCard({
  icon: Icon,
  title,
  text,
  children,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <Card className="flex flex-col">
      <Icon aria-hidden className="size-6 text-accent" />
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 grow text-sm leading-relaxed text-muted">{text}</p>
      {children}
    </Card>
  );
}
