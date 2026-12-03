import React, { useEffect } from "react";

const ScrollUp = () => {
  useEffect(() => {
    const onScroll = () => {
      const el = document.querySelector(".scrollup");
      if (!el) return;
      if (window.scrollY > 400) el.classList.add("show-scroll");
      else el.classList.remove("show-scroll");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a href="#home" className="scrollup" aria-label="Kembali ke atas">
      <i className="bx bx-up-arrow-alt"></i>
    </a>
  );
};

export default ScrollUp;
