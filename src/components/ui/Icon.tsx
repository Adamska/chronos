const PATHS = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16.2 16.2 20.5 20.5",
  settings: "M4 7h9M18 7h2M4 17h2M11 17h9M15.5 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM8.5 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z",
  previous: "m14.5 5.5-6.5 6.5 6.5 6.5",
  next: "m9.5 5.5 6.5 6.5-6.5 6.5",
  close: "m6 6 12 12M18 6 6 18",
  layers: "m12 3.5 9 5-9 5-9-5 9-5ZM3.5 13l8.5 4.7 8.5-4.7",
  sound: "M4.5 9.5v5h3.2l4.8 4v-13l-4.8 4H4.5ZM16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2",
  muted: "M4.5 9.5v5h3.2l4.8 4v-13l-4.8 4H4.5ZM16.5 9.8l4.4 4.4M20.9 9.8l-4.4 4.4",
  note: "M9 17.5V6l10.5-2v11.5M9 17.5a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0ZM19.5 15.5a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0Z",
  shrink: "M3.5 12h17M7.5 8l-4 4 4 4M16.5 8l4 4-4 4",
  present: "M4 9V4.5h4.5M15.5 4.5H20V9M20 15v4.5h-4.5M8.5 19.5H4V15",
  target: "M12 5.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4",
  arrow: "M4.5 12h14.5M13 6l6 6-6 6",
  external: "M9 6h9v9M18 6 7 17",
  curtain: "M12 3v18M4 5.5h5M4 5.5v13M4 18.5h5M15 5.5h5v13h-5M17 9.5l2.2 2.5-2.2 2.5",
  book: "M12 6.5C10 5 7 4.5 3.5 4.8v13.4c3.5-.3 6.5.2 8.5 1.7 2-1.5 5-2 8.5-1.7V4.8C17 4.5 14 5 12 6.5Zm0 0v13.4",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "size-5" }: { readonly name: IconName; readonly className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}

export function PlayIcon({ playing, className = "size-4" }: { readonly playing: boolean; readonly className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
      {playing ? <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" /> : <path d="M4 2.5v11a.6.6 0 0 0 .9.5l9-5.5a.6.6 0 0 0 0-1l-9-5.5a.6.6 0 0 0-.9.5Z" />}
    </svg>
  );
}
