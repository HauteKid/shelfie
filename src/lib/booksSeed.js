import { coverColorForTitle } from "@/lib/colors";

/** v4: обложки только через Open Library /b/id/ (проверенные cover_i) */
export const STORAGE_KEY = "shelfie-books-v4";

/** @param {Record<string, unknown>} p */
export function makeBook(p) {
  return {
    id: String(p.id),
    title: String(p.title),
    author: String(p.author),
    coverUrl: String(p.coverUrl ?? ""),
    coverColor: coverColorForTitle(String(p.title)),
    status: String(p.status),
    progress: Number(p.progress ?? 0),
    addedAt: String(p.addedAt ?? new Date().toISOString()),
  };
}

export const SECTIONS = [
  { key: "reading", title: "В процессе" },
  { key: "read", title: "Прочитанные" },
  { key: "want", title: "Вишлист" },
  { key: "owned", title: "В коллекции" },
];

/** cover_i из Open Library — у всех есть превью на covers.openlibrary.org */
export const SEED = [
  makeBook({
    id: "seed-r1",
    title: "Мастер и Маргарита",
    author: "М. Булгаков",
    coverUrl: "https://covers.openlibrary.org/b/id/12947486-M.jpg",
    status: "reading",
    progress: 68,
  }),
  makeBook({
    id: "seed-r2",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    coverUrl: "https://covers.openlibrary.org/b/id/13290711-M.jpg",
    status: "reading",
    progress: 23,
  }),
  makeBook({
    id: "seed-r3",
    title: "Дюна",
    author: "Ф. Герберт",
    coverUrl: "https://covers.openlibrary.org/b/id/11481354-M.jpg",
    status: "reading",
    progress: 41,
  }),
  makeBook({
    id: "seed-r4",
    title: "Atomic Habits",
    author: "James Clear",
    coverUrl: "https://covers.openlibrary.org/b/id/12539702-M.jpg",
    status: "reading",
    progress: 14,
  }),
  makeBook({
    id: "seed-d1",
    title: "Война и мир",
    author: "Л. Н. Толстой",
    coverUrl: "https://covers.openlibrary.org/b/id/12621906-M.jpg",
    status: "read",
    progress: 100,
  }),
  makeBook({
    id: "seed-d2",
    title: "Преступление и наказание",
    author: "Ф. М. Достоевский",
    coverUrl: "https://covers.openlibrary.org/b/id/9411873-M.jpg",
    status: "read",
    progress: 100,
  }),
  makeBook({
    id: "seed-d3",
    title: "Sapiens",
    author: "Юваль Ной Харари",
    coverUrl: "https://covers.openlibrary.org/b/id/8634250-M.jpg",
    status: "read",
    progress: 100,
  }),
  makeBook({
    id: "seed-d4",
    title: "1984",
    author: "Дж. Оруэлл",
    coverUrl: "https://covers.openlibrary.org/b/id/9267242-M.jpg",
    status: "read",
    progress: 100,
  }),
  makeBook({
    id: "seed-w1",
    title: "Братья Карамазовы",
    author: "Ф. М. Достоевский",
    coverUrl: "https://covers.openlibrary.org/b/id/8272336-M.jpg",
    status: "want",
    progress: 0,
  }),
  makeBook({
    id: "seed-w2",
    title: "Атомные привычки",
    author: "Дж. Клир",
    coverUrl: "https://covers.openlibrary.org/b/id/12539702-M.jpg",
    status: "want",
    progress: 0,
  }),
  makeBook({
    id: "seed-w3",
    title: "Сто лет одиночества",
    author: "Г. Гарсиа Маркес",
    coverUrl: "https://covers.openlibrary.org/b/id/12627383-M.jpg",
    status: "want",
    progress: 0,
  }),
  makeBook({
    id: "seed-o1",
    title: "The Body Keeps the Score",
    author: "Bessel van der Kolk",
    coverUrl: "https://covers.openlibrary.org/b/id/8315367-M.jpg",
    status: "owned",
    progress: 0,
  }),
];
