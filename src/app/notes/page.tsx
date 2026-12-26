
"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";

type Note = {
  id: number;
  title: string;
  content: string;
};

const INITIAL_NOTES: Note[] = [
  {
    id: 1,
    title: "Welcome to My Notes",
    content: "Testing the #3A1F8C indigo ink theme!",
  },
  {
    id: 2,
    title: "Grocery List",
    content: "Plantains, coffee beans, and notebooks.",
  },
];

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);

  const handleAddNote = () => {
    const newNote: Note = {
      id: Date.now(),
      title: `New Note #${notes.length + 1}`,
      content: "Click to start writing...",
    };

    setNotes((previousNotes) => [newNote, ...previousNotes]);
  };

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar />

      <main className="min-w-0 flex-1 p-6">
        <Header onAddNew={handleAddNote} />

        {/* Notes grid */}
        <section className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <article
              key={note.id}
              className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs transition-transform hover:-translate-y-0.5"
            >
              <h2 className="font-amita text-lg font-bold text-ink">
                {note.title}
              </h2>

              <p className="mt-2 text-sm text-ink-muted">
                {note.content}
              </p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
