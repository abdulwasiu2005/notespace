
"use client";

import {
  Bell,
  Moon,
  Plus,
  Search,
  Sun,
  UserRound,
} from "lucide-react";
import { usePathname } from "next/navigation";

type RouteConfig = {
  title: string;
  description?: string;
  buttonLabel?: string;
};

const routeConfig: Record<string, RouteConfig> = {
  "/sticky-notes": {
    title: "Stickies",
    description: "Your thoughts, freely arranged.",
    buttonLabel: "New Sticky",
  },
  "/notes": {
    title: "All Notes",
    description: "All your notes appear here. Drag important notes to the top.",
    buttonLabel: "New Note",
  },
  "/reminders": {
    title: "Reminders",
    description: "Here are your reminders.",
    buttonLabel: "New Reminder",
  },
  "/archive": {
    title: "Archive",
    description: "Archived notes appear here.",
  },
  "/trash": {
    title: "Trash",
    description: "Deleted notes appear here.",
  },
  "/settings": {
    title: "Settings",
    description: "Manage your NoteSpace preferences.",
  },
};

type HeaderProps = {
  onAddNew?: () => void;
};

export default function Header({ onAddNew }: HeaderProps) {
  const pathname = usePathname();

  const currentView = routeConfig[pathname] ?? {
    title: "Notes",
    description: "All your notes in one place.",
  };

  return (
    <header className="sticky top-4 z-40 mx-auto w-full max-w-5xl rounded-2xl border border-border-subtle bg-surface/80 px-6 py-3 shadow-sm backdrop-blur-md">

      {/* Top navigation */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-border-subtle bg-canvas px-4 py-2">
          <label htmlFor="search">
            <Search className="h-4 w-4 shrink-0 text-ink-muted" />
          </label>

          <input
            type="search"
            id="search"
            placeholder={`Search ${currentView.title.toLowerCase()}...`}
            className="min-w-0 flex-1 bg-transparent text-sm italic text-ink placeholder:text-ink-muted focus:outline-none"
          />
        </div>

        {/* Theme toggle - visual placeholder */}
        <button
          type="button"
          aria-label="Toggle theme"
          className="group rounded-lg p-2 transition-colors hover:bg-brand-fill/60"
        >
          <span className="relative block h-5 w-5">
            <Moon className="absolute h-5 w-5 opacity-100 transition-opacity duration-300 group-hover:opacity-0" />
            <Sun className="absolute h-5 w-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </span>
        </button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-lg p-2 transition-colors hover:bg-brand-fill/60"
        >
          <Bell className="h-5 w-5" />
        </button>

        {/* Profile */}
        <button
          type="button"
          aria-label="User profile"
          className="rounded-lg p-2 transition-colors hover:bg-brand-fill/60"
        >
          <UserRound className="h-5 w-5" />
        </button>
      </div>

      {/* Workspace toolbar */}
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-border-subtle pt-3">
        <div className="min-w-0">
          <h1 className="font-inter font-bold text-ink">
            {currentView.title}
          </h1>

          {currentView.description && (
            <p className="text-sm text-ink-muted">
              {currentView.description}
            </p>
          )}
        </div>

        {currentView.buttonLabel && (
          <button
            type="button"
            onClick={onAddNew}
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-sm font-medium text-canvas shadow-xs transition-opacity hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            <span>{currentView.buttonLabel}</span>
          </button>
        )}
      </div>
    </header>
  );
}
