export interface MarkdownHeading {
  id: string;
  level: 1 | 2 | 3 | 4;
  text: string;
}

/**
 * Create a stateful slugger that guarantees unique heading IDs in document order.
 */
export function createSlugger() {
  const counts = new Map<string, number>();

  return function slugify(rawText: string): string {
    const base =
      rawText
        .toLowerCase()
        .trim()
        .replace(/[^\p{L}\p{N}\s-]/gu, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "") || "section";

    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    return seen === 0 ? base : `${base}-${seen + 1}`;
  };
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/~~(.*?)~~/g, "$1")
    .replace(/\s+#+\s*$/, "")
    .trim();
}

/**
 * Extract h1–h4 headings from raw Markdown while ignoring fenced code blocks.
 */
export function extractMarkdownHeadings(markdown: string): MarkdownHeading[] {
  const headings: MarkdownHeading[] = [];
  const slugify = createSlugger();
  const lines = markdown.split(/\r?\n/);

  let inFence = false;
  let fenceMarker = "";

  for (const line of lines) {
    const trimmed = line.trim();
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceMarker = marker;
      } else if (marker === fenceMarker) {
        inFence = false;
        fenceMarker = "";
      }
      continue;
    }

    if (inFence) continue;

    const match = line.match(/^\s{0,3}(#{1,4})\s+(.+?)\s*$/);
    if (!match) continue;

    const level = match[1].length as 1 | 2 | 3 | 4;
    const text = stripInlineMarkdown(match[2]);
    if (!text) continue;

    headings.push({
      id: slugify(text),
      level,
      text,
    });
  }

  return headings;
}
