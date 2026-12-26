
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  StickyNote,
  FileText,
  BellRing,
  Archive,
  Trash2,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const SIDEBAR_ITEMS = [
  { label: "Stickies", icon: StickyNote, href: "/sticky-notes" },
  { label: "Notes", icon: FileText, href: "/notes" },
  { label: "Reminders", icon: BellRing, href: "/reminders" },
  { label: "Archive", icon: Archive, href: "/archive" },
  { label: "Trash", icon: Trash2, href: "/trash" },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();

  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-20"
      } flex h-screen shrink-0 flex-col rounded-r-3xl border-r border-border-subtle bg-surface p-4 transition-all duration-300`}
    >
      {/* Logo and sidebar controls */}
      <div className="mx-1 my-4 flex items-center justify-between">
        
        <button
          type="button"
          onClick={() => !isOpen && setIsOpen(true)}
          aria-label={isOpen ? "NoteSpace" : "Open sidebar"}
          aria-expanded={isOpen}
          className="group relative flex shrink-0 items-center gap-2 rounded-xl text-ink transition-colors hover:bg-brand-fill/40"
        >
          {/* Fixed-size icon container */}
          <span className="relative grid h-10 w-10 shrink-0 place-items-center">
            <Image
              src="/icon.svg"
              alt=""
              width={40}
              height={40}
              className={`absolute inset-0 transition-opacity duration-200 ${
                isOpen ? "opacity-100" : "group-hover:opacity-0"
              }`}
            />

            <PanelLeftOpen
              className={`absolute h-5 w-5 transition-opacity duration-200 ${
                isOpen
                  ? "opacity-0"
                  : "opacity-0 group-hover:opacity-100"
              }`}
            />
          </span>

          {isOpen && (
            <span className="whitespace-nowrap font-amita text-2xl font-bold">
              NoteSpace
            </span>
          )}
        </button>


        {isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close sidebar"
            className="rounded-md p-2 transition-colors hover:bg-brand-fill"
          >
            <PanelLeftClose className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Main navigation */}
      <nav className="mt-10 flex flex-1 flex-col font-inter">
        <ul className="flex flex-1 flex-col gap-2">
          {SIDEBAR_ITEMS.map(({ label, icon: Icon, href }) => {
            const isActive =
              pathname === href || pathname.startsWith(`${href}/`);

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  title={!isOpen ? label : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 tracking-wider transition-colors ${
                    isActive
                      ? "bg-brand-fill text-ink font-semibold"
                      : "text-ink hover:bg-brand-fill/60"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {isOpen && <span>{label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Settings pinned to bottom */}
        <Link
          href="/settings"
          aria-current={pathname.startsWith("/settings") ? "page" : undefined}
          title={!isOpen ? "Settings" : undefined}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 tracking-wider transition-colors ${
            pathname.startsWith("/settings")
              ? "bg-brand-fill text-ink font-semibold"
              : "text-ink hover:bg-brand-fill/60"
          }`}
        >
          <Settings className="h-5 w-5 shrink-0" />
          {isOpen && <span>Settings</span>}
        </Link>
      </nav>
    </aside>
  );
}
