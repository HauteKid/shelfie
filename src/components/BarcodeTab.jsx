"use client";

import { useEffect, useRef } from "react";

/** @param {{ onDecoded: (text: string) => void }} props */
export function BarcodeTab({ onDecoded }) {
  const cb = useRef(onDecoded);
  cb.current = onDecoded;

  useEffect(() => {
    let scanner = /** @type {import('html5-qrcode').Html5Qrcode | null} */ (
      null
    );
    let cancelled = false;

    (async () => {
      try {
        const { Html5Qrcode } = await import("html5-qrcode");
        if (cancelled) return;
        scanner = new Html5Qrcode("barcode-reader");
        await scanner.start(
          { facingMode: "environment" },
          { fps: 8, qrbox: { width: 280, height: 140 } },
          (decodedText) => {
            cb.current(decodedText);
          },
          () => {}
        );
      } catch {
        /* нет камеры или доступа */
      }
    })();

    return () => {
      cancelled = true;
      if (scanner) {
        scanner.stop().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="relative">
      <div
        id="barcode-reader"
        className="relative h-[200px] overflow-hidden rounded-[14px] bg-[#0a0a0a]"
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-[14px]">
        <div className="relative h-[140px] w-[220px]">
          <span
            className="absolute left-0 top-0 block h-5 w-5 border-l-2 border-t-2 border-white"
            aria-hidden
          />
          <span
            className="absolute right-0 top-0 block h-5 w-5 border-r-2 border-t-2 border-white"
            aria-hidden
          />
          <span
            className="absolute bottom-0 left-0 block h-5 w-5 border-b-2 border-l-2 border-white"
            aria-hidden
          />
          <span
            className="absolute bottom-0 right-0 block h-5 w-5 border-b-2 border-r-2 border-white"
            aria-hidden
          />
          <div
            className="animate-scan-line absolute left-[10%] right-[10%] h-0.5 rounded-full"
            style={{
              background: "rgba(255, 80, 80, 0.85)",
              position: "absolute",
            }}
          />
        </div>
      </div>
      <p className="mt-3 text-center text-[13px] text-text-secondary">
        Наведи на штрихкод книги
      </p>
    </div>
  );
}
