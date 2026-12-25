import { onDark } from "@/scene/temporal";
import type { ReactNode } from "react";

export function Section({ label, children }: { readonly label: string; readonly children: ReactNode }) {
  return (
    <section className="border-t border-hairline px-5 py-4">
      <h3 className="eyebrow mb-2.5">{label}</h3>
      {children}
    </section>
  );
}

export function Badge({ children, color }: { readonly children: ReactNode; readonly color?: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-[3px] border border-hairline bg-panel/90 px-2.5 py-1 tabular-nums text-[12.5px] text-ink"
    >
      {color ? <span className="size-1.5 rounded-full" style={{ background: onDark(color) }} /> : null}
      {children}
    </span>
  );
}

export function ActionButton({ onClick, children }: { readonly onClick: () => void; readonly children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-ochre/35 bg-ochre/10 px-4 text-[13.5px] text-ochre-soft transition hover:bg-ochre/20"
    >
      {children}
    </button>
  );
}
