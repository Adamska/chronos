export function SwitchTrack({ on }: { readonly on: boolean }) {
  return (
    <span aria-hidden className={`flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${on ? "bg-ochre" : "bg-ink/25"}`}>
      <span className={`size-5 rounded-full bg-ink shadow transition-transform duration-200 ease-settle ${on ? "translate-x-4" : ""}`} />
    </span>
  );
}
