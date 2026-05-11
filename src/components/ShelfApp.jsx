"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ShelfSection } from "./ShelfSection";
import { AddBookModal } from "./AddBookModal";
import { coverColorForTitle } from "@/lib/colors";
import { SECTIONS, SEED, STORAGE_KEY, makeBook } from "@/lib/booksSeed";

export default function ShelfApp() {
  const router = useRouter();
  const [books, setBooks] = useState(SEED);
  const [modalOpen, setModalOpen] = useState(false);
  const skipInitialPersist = useRef(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) {
          setBooks(parsed.map((b) => makeBook(b)));
          return;
        }
      }
    } catch {
      /* ignore */
    }
    setBooks(SEED);
  }, []);

  useEffect(() => {
    if (skipInitialPersist.current) {
      skipInitialPersist.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch {
      /* ignore */
    }
  }, [books]);

  /** @param {ReturnType<typeof makeBook>} book */
  const handleAdd = (book) => {
    setBooks((prev) => [
      ...prev,
      {
        ...book,
        coverColor: coverColorForTitle(book.title),
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-bg-page pb-28">
      <header className="px-5 pb-2 pt-6">
        <div className="flex items-start justify-center">
          <div className="w-11 shrink-0" aria-hidden />
          <div className="min-w-0 flex-1 text-center">
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "13px",
                fontStyle: "italic",
                color: "#9A958E",
                fontWeight: 400,
              }}
            >
              моя
            </p>
            <h1
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "36px",
                fontWeight: 500,
                letterSpacing: "-1px",
                color: "#1C1C1A",
                lineHeight: 1.0,
                textTransform: "none",
                marginTop: "2px",
              }}
            >
              Полка
            </h1>
          </div>
          <div className="flex w-11 shrink-0 justify-end">
            <button
              type="button"
              aria-label="Поиск книги"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border-none bg-transparent text-text-secondary"
              onClick={() => setModalOpen(true)}
            >
              <Search size={22} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <main className="pt-2">
        {SECTIONS.map((sec, i) => {
          const list = books.filter((b) => b.status === sec.key);
          return (
            <ShelfSection
              key={sec.key}
              title={sec.title}
              books={list}
              sectionKey={sec.key}
              showDivider={i < SECTIONS.length - 1}
              onOpen={(sectionKey) => router.push(`/section/${sectionKey}`)}
            />
          );
        })}
      </main>

      <motion.button
        type="button"
        aria-label="Добавить книгу"
        className="fixed bottom-7 left-1/2 z-30 flex h-[52px] w-[52px] -translate-x-1/2 items-center justify-center rounded-2xl border-none text-2xl text-white"
        style={{
          background: "#1C1C1A",
          boxShadow: "0 4px 20px rgba(28, 28, 26, 0.25)",
        }}
        onClick={() => setModalOpen(true)}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      >
        +
      </motion.button>

      <AddBookModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAdd}
      />
    </div>
  );
}
