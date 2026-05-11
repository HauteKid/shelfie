"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SearchTab } from "./SearchTab";
import { BarcodeTab } from "./BarcodeTab";
import { fetchBookByIsbn } from "@/lib/booksApi";
import { coverColorForTitle } from "@/lib/colors";

const SHELF_OPTIONS = [
  ["reading", "В процессе"],
  ["read", "Прочитанные"],
  ["want", "Вишлист"],
  ["owned", "В коллекции"],
];

/**
 * @param {{
 *   open: boolean;
 *   onClose: () => void;
 *   onAdd: (book: { title: string; author: string; coverUrl: string; coverColor: string; status: string; progress: number; addedAt: string; id: string }) => void;
 *   initialTab?: 'search' | 'barcode';
 * }} props
 */
export function AddBookModal({ open, onClose, onAdd, initialTab = "search" }) {
  const [tab, setTab] = useState(/** @type {'search' | 'barcode'} */ ("search"));

  useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);
  const [selected, setSelected] = useState(
    /** @type {{ title: string; author: string; coverUrl: string } | null} */ (
      null
    )
  );
  const [shelf, setShelf] = useState(/** @type {string} */ ("reading"));

  const reset = () => {
    setSelected(null);
    setShelf("reading");
    setTab("search");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const add = () => {
    if (!selected) return;
    onAdd({
      id: crypto.randomUUID(),
      title: selected.title,
      author: selected.author,
      coverUrl: selected.coverUrl,
      coverColor: coverColorForTitle(selected.title),
      status: shelf,
      progress: shelf === "reading" ? 5 : 0,
      addedAt: new Date().toISOString(),
    });
    handleClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            role="presentation"
            className="fixed inset-0 z-40 bg-black/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            className="fixed bottom-0 left-0 right-0 z-50 max-h-[90vh] overflow-y-auto rounded-t-[24px] px-5 pb-9 pt-2"
            style={{ background: "#FAFAF5" }}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
          >
            <div
              className="mx-auto mb-[18px] h-1 w-9 rounded-sm"
              style={{ background: "#D8D3C8" }}
            />
            <h2 className="mb-4 text-center font-serif text-lg font-medium text-text-primary">
              Добавить книгу
            </h2>
            <div
              className="mb-4 flex rounded-xl p-[3px]"
              style={{ background: "#EDE8DF" }}
            >
              <button
                type="button"
                onClick={() => setTab("search")}
                className="min-h-[44px] flex-1 rounded-[9px] px-3 py-2 text-sm font-medium transition-colors"
                style={{
                  background: tab === "search" ? "#1C1C1A" : "transparent",
                  color: tab === "search" ? "#fff" : "#7A7570",
                }}
              >
                Поиск
              </button>
              <button
                type="button"
                onClick={() => setTab("barcode")}
                className="min-h-[44px] flex-1 rounded-[9px] px-3 py-2 text-sm font-medium transition-colors"
                style={{
                  background: tab === "barcode" ? "#1C1C1A" : "transparent",
                  color: tab === "barcode" ? "#fff" : "#7A7570",
                }}
              >
                Штрихкод
              </button>
            </div>

            {tab === "search" ? (
              <SearchTab
                selected={selected}
                onSelect={(hit) => setSelected(hit)}
              />
            ) : (
              <BarcodeTab
                onDecoded={async (text) => {
                  const book = await fetchBookByIsbn(text);
                  if (book) setSelected(book);
                }}
              />
            )}

            <AnimatePresence>
              {selected ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="mt-6 space-y-3"
                >
                  <p className="text-xs text-text-muted">Добавить на полку</p>
                  <div className="flex flex-wrap gap-2">
                    {SHELF_OPTIONS.map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setShelf(key)}
                        className="min-h-[44px] rounded-pill px-3.5 py-1.5 text-xs"
                        style={{
                          background: shelf === key ? "#1C1C1A" : "#EDE8DF",
                          color: shelf === key ? "#F5F0E8" : "#7A7570",
                          border: "none",
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={add}
                    className="mt-2 w-full min-h-[48px] rounded-btn py-3.5 text-[15px] font-medium"
                    style={{
                      background: "#1C1C1A",
                      color: "#F5F0E8",
                      border: "none",
                      opacity: selected ? 1 : 0.4,
                    }}
                  >
                    Добавить книгу
                  </button>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
