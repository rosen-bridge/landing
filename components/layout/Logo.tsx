export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-3">
      <img src="/assets/logo/rosen-logo.svg" alt="" className="size-9" />
      <span className={`whitespace-nowrap text-sm font-bold uppercase tracking-[0.18em] ${compact ? "max-[28rem]:sr-only" : ""}`}>Rosen Bridge</span>
    </a>
  );
}
