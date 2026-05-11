"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { searchBooks } from "@/lib/booksApi";

/**
 * @param {{
 *   selected: { title: string; author: string; coverUrl: string } | null;
 *   onSelect: (hit: { title: string; author: string; coverUrl: string }) => void;
 * }} props
 */
export function SearchTab({ selected, onSelect }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState(
    /** @type {Array<{ title: string; author: string; coverUrl: string }>} */ (
      []
    )
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!q.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    const t = setTimeout(() => {
      setLoading(true);
      searchBooks(q, { signal: controller.signal })
        .then(setResults)
        .catch(() => {
          if (!controller.signal.aborted) setResults([]);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 400);
    return () => {
      clearTimeout(t);
      controller.abort();
      setLoading(false);
    };
  }, [q]);

  return (
    <div className="space-y-3">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Название или автор"
        className="w-full rounded-[10px] border-none px-3.5 py-2.5 text-[15px] text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-text-primary/15"
        style={{ background: "#EDE8DF" }}
      />
      {loading ? (
        <p className="text-center text-sm text-text-secondary">Поиск…</p>
      ) : null}
      <ul className="max-h-64 space-y-1 overflow-y-auto">
        {results.map((hit, i) => {
          const isSel =
            selected?.title === hit.title && selected?.author === hit.author;
          return (
            <li key={`${hit.title}-${i}`}>
              <button
                type="button"
                onClick={() => onSelect(hit)}
                className="flex w-full cursor-pointer items-center gap-3 rounded-[10px] p-2.5 text-left min-h-[44px]"
                style={{
                  background: isSel ? "#EDE8DF" : "transparent",
                }}
              >
                <div
                  className="relative shrink-0 overflow-hidden rounded"
                  style={{ width: 38, height: 54 }}
                >
                  {hit.coverUrl ? (
                    <Image
                      src={hit.coverUrl}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="38px"
                      unoptimized
                    />
                  ) : (
                    <div
                      className="h-full w-full bg-bg-secondary"
                      aria-hidden
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-text-primary line-clamp-2">
                    {hit.title}
                  </p>
                  <p className="text-[11px] text-text-secondary">{hit.author}</p>
                </div>
                {isSel ? (
                  <Check className="h-[18px] w-[18px] shrink-0 text-text-primary" />
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
