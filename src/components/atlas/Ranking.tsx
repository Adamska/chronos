"use client";

const ROW = 38;

export interface RankedItem {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly text: string;
  readonly color?: string;
  readonly onSelect?: () => void;
}

export function Ranking({ items }: { readonly items: readonly RankedItem[] }) {
  const largest = items[0]?.value ?? 1;
  const places = new Map(items.map((item, index) => [item.id, index]));
  const stable = [...items].sort((a, b) => a.id.localeCompare(b.id));
  return (
    <ol className="relative mt-1.5" style={{ height: items.length * ROW }}>
      {stable.map((item) => {
        const place = places.get(item.id) ?? 0;
        const Tag = item.onSelect ? "button" : "div";
        return (
          <li key={item.id} aria-posinset={place + 1} aria-setsize={items.length} className="ranking-row absolute inset-x-0 top-0" style={{ transform: `translateY(${place * ROW}px)` }}>
            <Tag
              type={item.onSelect ? "button" : undefined}
              onClick={item.onSelect}
              className={`-mx-2 block w-[calc(100%+1rem)] rounded-lg px-2 pb-1.5 pt-1 text-left text-[13.5px] ${item.onSelect ? "transition hover:bg-ink/5" : ""}`}
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="truncate text-ink">{item.label}</span>
                <span className="shrink-0 text-[13px] tabular-nums text-ink-muted">{item.text}</span>
              </span>
              <span className="mt-1 block h-[3px] overflow-hidden rounded-full bg-line">
                <span className="ranking-bar block h-full origin-left" style={{ background: item.color ?? "var(--color-ochre)", transform: `scaleX(${Math.max(0.02, item.value / largest).toFixed(3)})` }} />
              </span>
            </Tag>
          </li>
        );
      })}
    </ol>
  );
}
