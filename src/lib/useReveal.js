import { useLayoutEffect, useRef, useState } from "react";

/**
 * Untuk animasi "muncul saat terlihat". Mengembalikan [ref, state]:
 * "waiting" sampai elemen masuk layar, lalu "shown". Tanpa IntersectionObserver (mis. di
 * test), atau kalau pengguna memilih mengurangi gerakan, state tetap "idle" dan isinya
 * langsung tampil tanpa animasi. Dijalankan sebelum layar digambar supaya tidak berkedip.
 */
export const useReveal = () => {
  const ref = useRef(null);
  const [state, setState] = useState("idle");

  useLayoutEffect(() => {
    const el = ref.current;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!el || calm || typeof IntersectionObserver === "undefined") return undefined;

    setState("waiting");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, state];
};
