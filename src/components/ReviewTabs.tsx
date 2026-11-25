"use client";

import { useState, type ReactNode } from "react";

/** Tabs for review groups. All panels are server-rendered (good for SEO); only visibility toggles. */
export function ReviewTabs({ tabs }: { tabs: { key: string; label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0]?.key);
  return (
    <div>
      <div role="tablist" className="inline-flex rounded-full bg-white p-1 shadow-sm">
        {tabs.map((tb) => (
          <button
            key={tb.key}
            role="tab"
            id={`tab-${tb.key}`}
            aria-selected={active === tb.key}
            aria-controls={`panel-${tb.key}`}
            onClick={() => setActive(tb.key)}
            className={`rounded-full px-5 py-2 text-sm font-bold ${active === tb.key ? "bg-ink text-white" : "text-ink"}`}
          >
            {tb.label}
          </button>
        ))}
      </div>
      {tabs.map((tb) => (
        <div key={tb.key} role="tabpanel" id={`panel-${tb.key}`} aria-labelledby={`tab-${tb.key}`} hidden={active !== tb.key} className="mt-8">
          {tb.content}
        </div>
      ))}
    </div>
  );
}
