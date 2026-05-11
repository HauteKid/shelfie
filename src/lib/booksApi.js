/** @param {AbortSignal | undefined} userSignal @param {number} timeoutMs */
function searchAbortSignal(userSignal, timeoutMs) {
  if (typeof AbortSignal === "undefined") return userSignal;
  if (typeof AbortSignal.timeout !== "function") return userSignal;
  const timeout = AbortSignal.timeout(timeoutMs);
  if (!userSignal) return timeout;
  if (typeof AbortSignal.any === "function") {
    return AbortSignal.any([userSignal, timeout]);
  }
  return userSignal;
}

/** @param {unknown} item */
function mapGoogleItem(item) {
  const v = /** @type {{ volumeInfo?: Record<string, unknown> }} */ (item);
  const vi = v.volumeInfo ?? {};
  const authors = /** @type {string[] | undefined} */ (vi.authors);
  const imageLinks = /** @type {{ thumbnail?: string } | undefined} */ (
    vi.imageLinks
  );
  const thumb = imageLinks?.thumbnail?.replace(/^http:/, "https:") ?? "";
  return {
    title: String(vi.title ?? "Без названия"),
    author: authors?.[0] ?? "Автор неизвестен",
    coverUrl: thumb,
  };
}

/** @param {unknown} doc */
function mapOpenLibraryDoc(doc) {
  const d = /** @type {Record<string, unknown>} */ (doc);
  const authors = /** @type {string[] | undefined} */ (d.author_name);
  const coverI = /** @type {number | undefined} */ (d.cover_i);
  return {
    title: String(d.title ?? "Без названия"),
    author: authors?.[0] ?? "Автор неизвестен",
    coverUrl: coverI
      ? `https://covers.openlibrary.org/b/id/${coverI}-M.jpg`
      : "",
  };
}

/**
 * @param {string} query
 * @param {{ signal?: AbortSignal }} [options]
 */
export async function searchBooks(query, options = {}) {
  const signal = searchAbortSignal(options.signal, 15_000);
  const q = query.trim();
  if (!q) return [];

  const gRes = await fetch(
    `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=6`,
    { signal }
  );
  if (gRes.ok) {
    const data = /** @type {{ items?: unknown[] }} */ (await gRes.json());
    if (data.items?.length) {
      return data.items.map(mapGoogleItem);
    }
  }

  const olRes = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=6`,
    { signal }
  );
  if (!olRes.ok) return [];
  const olData = /** @type {{ docs?: unknown[] }} */ (await olRes.json());
  const docs = olData.docs ?? [];
  return docs.map(mapOpenLibraryDoc);
}

/** @param {string} isbn */
export async function fetchBookByIsbn(isbn) {
  const clean = isbn.replace(/[^0-9X]/gi, "");
  if (!clean) return null;
  const res = await fetch(
    `https://www.googleapis.com/books/v1/volumes?q=isbn:${encodeURIComponent(clean)}`
  );
  if (!res.ok) return null;
  const data = /** @type {{ items?: unknown[] }} */ (await res.json());
  const item = data.items?.[0];
  if (!item) return null;
  return mapGoogleItem(item);
}
