"use client";

import { BookCard } from "./BookCard";
import { GlassShelf } from "./GlassShelf";
import { SECTIONS } from "@/lib/booksSeed";

/**
 * @param {{
 *   title: string;
 *   books: Array<{ id: string; title: string; author: string; coverUrl: string; coverColor: string; progress: number; status: string }>;
 *   sectionKey: 'reading' | 'read' | 'want' | 'owned';
 *   showDivider?: boolean;
 *   onOpen?: (sectionKey: 'reading' | 'read' | 'want' | 'owned') => void;
 * }} props
 */
export function ShelfSection({
  title,
  books,
  sectionKey,
  showDivider = true,
  onOpen,
}) {
  const sectionIndex = SECTIONS.findIndex((s) => s.key === sectionKey);
  const colorIndex = sectionIndex >= 0 ? sectionIndex : 0;

  return (
    <section className="mb-7">
      <button
        type="button"
        className="mb-3 min-h-[44px] w-full px-5 py-1 text-left"
        onClick={() => onOpen?.(sectionKey)}
      >
        <h2
          style={{
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            fontSize: "18px",
            fontWeight: 600,
            letterSpacing: "-0.3px",
            color: "#1C1C1A",
          }}
        >
          {title}
        </h2>
        <p
          style={{
            fontSize: "12px",
            color: "#B4AFA8",
            fontFamily: "sans-serif",
            marginTop: "2px",
          }}
        >
          {books.length}{" "}
          {books.length === 1 ? "книга" : books.length < 5 ? "книги" : "книг"}
        </p>
      </button>

      <div
        style={{ position: "relative", paddingBottom: 0 }}
        className="scrollbar-none"
      >
        <div
          className="scrollbar-none"
          style={{
            display: "flex",
            gap: "8px",
            padding: "0 20px",
            paddingBottom: 0,
            overflowX: "auto",
            scrollbarWidth: "none",
            alignItems: "flex-end",
            msOverflowStyle: "none",
          }}
        >
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        {books.length > 0 ? (
          <GlassShelf colorIndex={colorIndex} />
        ) : null}
      </div>

      {showDivider ? (
        <div
          className="mx-5 mt-7 h-px"
          style={{ background: "rgba(0, 0, 0, 0.06)" }}
        />
      ) : null}
    </section>
  );
}
