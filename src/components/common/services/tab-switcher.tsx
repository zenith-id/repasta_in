"use client";

import type { LucideIcon } from "lucide-react";

export type TabId = "all" | "laptop" | "pc";

interface TabItem {
  id: TabId;
  label: string;
  icon: LucideIcon;
}

interface TabSwitcherProps {
  tabs: readonly TabItem[];
  active: TabId;
  onChange: (id: TabId) => void;
}

export function TabSwitcher({ tabs, active, onChange }: TabSwitcherProps) {
  return (
    <div className="flex justify-center mb-8">
      <div className="grid w-full grid-cols-3 gap-1 rounded-2xl border border-border bg-card p-1 sm:inline-flex sm:w-auto">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={active === id}
            className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 sm:gap-2 sm:px-6 sm:text-sm ${
              active === id
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "text-foreground/80 hover:bg-background/60 hover:text-foreground"
            }`}
          >
            <Icon size={15} className="hidden shrink-0 sm:block" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
