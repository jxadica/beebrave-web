import type { ReactNode } from "react";

/**
 * Minimal, safe text formatter for admin-written content (no HTML allowed):
 *   "## Heading"  → <h2>
 *   "- item"      → bullet list
 *   blank line    → new paragraph
 *   emails/URLs   → links
 */
function linkify(text: string): ReactNode[] {
  return text.split(/(\b[\w.+-]+@[\w-]+\.[\w.]+\b|https?:\/\/[^\s)]+)/g).map((part, i) => {
    if (/^https?:\/\//.test(part)) return <a key={i} href={part} className="text-brand-dark underline" rel="noopener noreferrer">{part}</a>;
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) return <a key={i} href={`mailto:${part}`} className="text-brand-dark underline">{part}</a>;
    return part;
  });
}

export function RichText({ text, className = "" }: { text: string; className?: string }) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n{2,}/);
  const out: ReactNode[] = [];
  blocks.forEach((block, bi) => {
    const lines = block.split("\n").filter((l) => l.trim());
    let para: string[] = [];
    let list: string[] = [];
    const flushPara = () => {
      if (para.length) out.push(<p key={`p${bi}-${out.length}`}>{linkify(para.join(" "))}</p>);
      para = [];
    };
    const flushList = () => {
      if (list.length) out.push(<ul key={`u${bi}-${out.length}`} className="list-disc space-y-1 pl-6">{list.map((l, i) => <li key={i}>{linkify(l)}</li>)}</ul>);
      list = [];
    };
    for (const line of lines) {
      if (line.startsWith("## ")) {
        flushPara(); flushList();
        out.push(<h2 key={`h${bi}-${out.length}`} className="pt-4 text-xl text-ink">{line.slice(3)}</h2>);
      } else if (line.startsWith("- ")) {
        flushPara();
        list.push(line.slice(2));
      } else {
        flushList();
        para.push(line);
      }
    }
    flushPara(); flushList();
  });
  return <div className={`space-y-4 leading-relaxed text-slate-700 ${className}`}>{out}</div>;
}
