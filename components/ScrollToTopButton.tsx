"use client";

import { useEffect, useState } from "react";

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      id="scrollToTopBtn"
      type="button"
      title="Go to top"
      onClick={handleClick}
      className={isVisible ? "visible" : ""}
      aria-label="Scroll to top"
      aria-hidden={!isVisible}
    >
      ↑ Back to Top
    </button>
  );
}
