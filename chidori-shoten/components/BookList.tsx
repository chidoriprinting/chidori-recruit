"use client";

import { useState } from "react";
import { books, genres, type GenreId } from "@/data/site";
import { GenreBadge } from "./GenreBadge";

export function BookList() {
  const [filter, setFilter] = useState<GenreId | "all">("all");
  // おすすめ本があるジャンルだけタブに出します
  const tabs = genres.filter((g) => books.some((b) => b.genre === g.id));
  const shown = filter === "all" ? books : books.filter((b) => b.genre === filter);

  return (
    <div>
      <div role="group" aria-label="ジャンルで絞り込む" className="mb-8 flex flex-wrap justify-center gap-2">
        <TabButton active={filter === "all"} onClick={() => setFilter("all")} color="#1E5AA8" dark="#123A6E">
          すべて
        </TabButton>
        {tabs.map((g) => (
          <TabButton key={g.id} active={filter === g.id} onClick={() => setFilter(g.id)} color={g.color} dark={g.dark}>
            {g.name}
          </TabButton>
        ))}
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((book) => {
          const g = genres.find((x) => x.id === book.genre)!;
          return (
            <li
              key={book.title}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              style={{ borderTop: `5px solid ${g.color}` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={book.image}
                alt={`『${book.title}』の表紙`}
                width={96}
                height={136}
                loading="lazy"
                className="h-34 w-24 flex-none rounded-md object-cover shadow-md"
              />
              <div className="min-w-0">
                <GenreBadge genreId={book.genre} />
                <h3 className="mt-2 font-bold leading-snug text-ink">{book.title}</h3>
                <p className="text-sm text-slate-600">{book.author}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{book.comment}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  color,
  dark,
  children,
}: {
  active: boolean;
  onClick: () => void;
  color: string;
  dark: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="rounded-full border-2 px-4 py-1.5 text-sm font-bold transition"
      style={active ? { background: dark, borderColor: dark, color: "#fff" } : { borderColor: color, color: dark, background: "#fff" }}
    >
      {children}
    </button>
  );
}
