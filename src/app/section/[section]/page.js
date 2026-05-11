"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { SECTIONS, SEED, STORAGE_KEY, makeBook } from "@/lib/booksSeed";

const sectionNames = Object.fromEntries(SECTIONS.map((s) => [s.key, s.title]));

function BookCoverThumb({ book }) {
  const [failed, setFailed] = useState(false);
  const show = Boolean(book.coverUrl) && !failed;
  return (
    <div
      className="relative overflow-hidden rounded"
      style={{ width: 52, height: 74 }}
    >
      {show ? (
        <Image
          src={book.coverUrl}
          alt=""
          fill
          className="object-cover"
          sizes="52px"
          unoptimized
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="h-full w-full" style={{ backgroundColor: book.coverColor }} />
      )}
    </div>
  );
}

export default function SectionPage() {
  const params = useParams();
  const section = String(params.section ?? "");
  const [books, setBooks] = useState(SEED);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        setBooks(parsed.map((b) => makeBook(b)));
      }
    } catch {
      /* ignore */
    }
  }, []);

  const list = useMemo(
    () => books.filter((b) => b.status === section),
    [books, section]
  );

  return (
    <div className="min-h-screen bg-bg-page px-5 pb-10 pt-6">
      <Link
        href="/"
        className="mb-5 inline-flex min-h-[44px] items-center text-sm text-text-secondary"
      >
        ← Назад к полкам
      </Link>
      <h1
        className="font-serif text-[30px] font-medium text-text-primary"
        style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
      >
        {sectionNames[section] ?? "Категория"}
      </h1>
      <p className="mt-1 text-sm text-text-secondary">
        Здесь уже показываем название и автора.
      </p>

      <div className="mt-6 space-y-3">
        {list.map((book) => (
          <article
            key={book.id}
            className="flex items-center gap-3 rounded-card bg-bg-card p-3"
          >
            <BookCoverThumb book={book} />
            <div className="min-w-0">
              <h2 className="line-clamp-2 text-sm font-medium text-text-primary">
                {book.title}
              </h2>
              <p className="truncate text-xs text-text-secondary">{book.author}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
