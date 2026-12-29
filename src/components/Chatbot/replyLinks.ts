export type ReplyLink = { href: string; label: string };
type ReplyPart = string | ReplyLink;

// Match Markdown links before raw URLs so a URL used as its own label appears once.
const LINK =
  /\[([^\]\n]*)\]\s*\(\s*<?((?:https?:\/\/|www\.)(?:[^\s()<>]|\([^\s()<>]*\))+)>?\s*\)|<((?:https?:\/\/|www\.)[^<>\s]+)>|\b(?:https?:\/\/|www\.)[^\s<>"*\[\]]+/gi;
const BULLET = /^\s*[-*•]\s+/;

function webAddress(value: string) {
  try {
    const url = new URL(/^www\./i.test(value) ? 'https://' + value : value);
    if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url;
  } catch {
    // Keep malformed addresses as ordinary text.
  }
  return null;
}

function linkKey(url: URL) {
  return url.origin + url.pathname.replace(/\/$/, '') + url.search + url.hash;
}

export function parseReply(text: string, reservedHref?: string) {
  const seen = new Set<string>();
  if (reservedHref) seen.add(linkKey(new URL(reservedHref)));
  const lines: { bullet: boolean; parts: ReplyPart[] }[] = [];
  for (const raw of text.replace(/\]\s*\n\s*\(/g, '](').split('\n')) {
    const line = raw.replace(BULLET, '').trim();
    const parts: ReplyPart[] = [];
    let offset = 0;
    for (const match of Array.from(line.matchAll(LINK))) {
      const [token, label, target, autolink] = match;
      let address = target || autolink || token.replace(/[.,;:!?]+$/, '');
      // Keep balanced parentheses in paths, but leave sentence punctuation outside the link.
      if (!target && !autolink && address.endsWith(')') && !address.includes('(')) {
        address = address.replace(/\)+$/, '');
      }
      const url = webAddress(address);
      if (!url) continue;
      const start = match.index!;
      const end = start + (target || autolink ? token.length : address.length);
      const bold = line.slice(start - 2, start) === '**' && line.startsWith('**', end);
      const prefix = line.slice(offset, bold ? start - 2 : start);
      if (prefix) parts.push(prefix);
      offset = bold ? end + 2 : end;
      const key = linkKey(url);
      if (seen.has(key)) continue;
      seen.add(key);
      const title = label?.trim().replace(/\*\*/g, '');
      parts.push({ href: url.href, label: title && !webAddress(title) ? title : address });
    }
    const tail = line.slice(offset);
    if (tail && !(offset && /^[.,;:!?]+$/.test(tail))) parts.push(tail);
    if (parts.some((part) => typeof part !== 'string' || /[^\s.,;:()[\]*-]/.test(part))) {
      lines.push({ bullet: BULLET.test(raw), parts });
    }
  }
  return lines;
}
