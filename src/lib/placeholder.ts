/**
 * Seed and admin data may still hold a stand-in ("Đang cập nhật — liên hệ Drone Việt qua Zalo…").
 * It is not content: pages hide it instead of showing visitors an unfinished site.
 */
export function isPlaceholder(text: string | null | undefined): boolean {
  return !text || text.trim() === "" || /^đang cập nhật/i.test(text.trim());
}

/** List items without the stand-ins. */
export function realItems(items: string[]): string[] {
  return items.filter((item) => !isPlaceholder(item));
}

/** FAQ entries whose answer is a real answer. */
export function realFaq<T extends { q: string; a: string }>(items: T[]): T[] {
  return items.filter((item) => item.q.trim() !== "" && !isPlaceholder(item.a));
}

/** Markdown with stand-in paragraphs removed; null when nothing real is left. */
export function realMarkdown(source: string | null | undefined): string | null {
  if (!source) return null;
  const kept = source.split(/\n\s*\n/).filter((paragraph) => !isPlaceholder(paragraph));
  return kept.length ? kept.join("\n\n") : null;
}
