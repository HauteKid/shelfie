"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const springHover = { type: "spring", damping: 30, stiffness: 200 };

/**
 * @param {{
 *   book: {
 *     title: string;
 *     coverUrl: string;
 *     coverColor: string;
 *     status: string;
 *   };
 * }} props
 */
const bookCoverStyle = {
  width: "min(118px, calc((100vw - 64px) / 3.25))",
};

export function BookCard({ book }) {
  const dimWishlist = book.status === "want";
  const [coverFailed, setCoverFailed] = useState(false);
  const showImage = Boolean(book.coverUrl) && !coverFailed;

  return (
    <motion.article
      className="shrink-0"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", damping: 20, stiffness: 250 }}
      style={{ opacity: dimWishlist ? 0.55 : 1, ...bookCoverStyle }}
    >
      <motion.div
        className="relative w-full overflow-hidden rounded-[6px] ring-1 ring-black/[0.06]"
        style={{
          aspectRatio: "80 / 118",
          marginBottom: 0,
          boxShadow:
            "0 2px 10px rgba(28, 28, 26, 0.1), 0 1px 3px rgba(28, 28, 26, 0.08)",
        }}
        whileHover={{ y: -6, transition: { duration: 0.28 } }}
        transition={springHover}
      >
        <div
          className="absolute bottom-0 left-0 top-0 z-[1] w-[5px]"
          style={{ background: "rgba(0,0,0,0.25)" }}
          aria-hidden
        />
        {showImage ? (
          <Image
            src={book.coverUrl}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 34vw, 118px"
            unoptimized
            onError={() => setCoverFailed(true)}
          />
        ) : (
          <div className="absolute inset-0" style={{ backgroundColor: book.coverColor }} />
        )}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(transparent 40%, rgba(0,0,0,0.55) 100%)",
          }}
        />
      </motion.div>
    </motion.article>
  );
}
