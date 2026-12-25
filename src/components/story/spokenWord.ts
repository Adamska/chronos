const NAME = "spoken";

export function clearSpokenWord(): void {
  if ("highlights" in CSS) CSS.highlights.delete(NAME);
}

function locate(root: Element, offset: number): readonly [node: Text, start: number] | null {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let remaining = offset;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const length = node.textContent?.length ?? 0;
    if (remaining < length) return [node as Text, remaining];
    remaining -= length;
  }
  return null;
}

export function markSpokenWord(narration: string, charIndex: number): void {
  if (!("highlights" in CSS)) return;
  const word = /^[\p{L}\p{N}'’.-]+/u.exec(narration.slice(charIndex))?.[0];
  if (!word) return;
  let cursor = 0;
  for (const paragraph of document.querySelectorAll("[data-narration]")) {
    const text = paragraph.textContent ?? "";
    const start = narration.indexOf(text, cursor);
    if (start < 0) return;
    cursor = start + text.length;
    if (charIndex < start || charIndex >= cursor) continue;
    const from = locate(paragraph, charIndex - start);
    const to = locate(paragraph, Math.min(text.length - 1, charIndex - start + word.length - 1));
    if (!from || !to) return;
    const range = new Range();
    range.setStart(from[0], from[1]);
    range.setEnd(to[0], to[1] + 1);
    CSS.highlights.set(NAME, new Highlight(range));
    return;
  }
}
