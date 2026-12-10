"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";

type LocationTabsProps = {
  label: string;
  groups: { id: string; label: string; items: { label: string; href: string }[] }[];
};

export default function LocationTabs({ label, groups }: LocationTabsProps) {
  const [active, setActive] = useState(groups[0].id);

  // Left and right arrow keys move between tabs
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    if (event.currentTarget.closest("[dir='rtl']")) step = -step;
    const next = groups[(index + step + groups.length) % groups.length];
    setActive(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  }

  return (
    <div>
      <div className="location-tabs" role="tablist" aria-label={label}>
        {groups.map((group, index) => (
          <button
            key={group.id}
            id={`tab-${group.id}`}
            type="button"
            role="tab"
            aria-selected={active === group.id}
            aria-controls={`panel-${group.id}`}
            tabIndex={active === group.id ? 0 : -1}
            onClick={() => setActive(group.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {group.label}
          </button>
        ))}
      </div>

      {/* All panels stay in the HTML so search engines can read them */}
      {groups.map((group) => (
        <div
          key={group.id}
          id={`panel-${group.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${group.id}`}
          hidden={active !== group.id}
        >
          <ul className="location-tabs-list">
            {group.items.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
