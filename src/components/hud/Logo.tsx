export function Logo({ compact = false }: { readonly compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 text-ink">
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
        <circle cx="16" cy="16" r="12.5" />
        <path d="M5.5 10.5c5.5 4.2 15.5 4.2 21 0M5.5 21.5c5.5-4.2 15.5-4.2 21 0" />
        <path d="M16 16V8.2M16 16l5.2 3.4" stroke="var(--color-ochre-soft)" strokeWidth="2.2" />
      </svg>
      <span className={`font-display text-[21px] font-medium tracking-[-0.01em] ${compact ? "max-lg:hidden" : ""}`}>Chronos</span>
    </span>
  );
}
