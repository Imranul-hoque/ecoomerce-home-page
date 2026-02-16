"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
};

const HorizontalScrollbar: React.FC<Props> = ({ children }) => {
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const update = () => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 2);
    setCanRight(el.clientWidth + el.scrollLeft < el.scrollWidth - 2);
  };

  useEffect(() => {
    update();
    const el = ref.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (dir: number) => {
    ref.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  return (
    <div className="relative group">
      {canLeft && (
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-0 bottom-0 z-10 w-10 flex items-center justify-center bg-card/80 shadow-md hover:bg-card transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft size={24} className="text-foreground" />
        </button>
      )}

      <div ref={ref} className="flex gap-3 overflow-x-hidden pb-2">{children}</div>

      {canRight && (
        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-0 bottom-0 z-10 w-10 flex items-center justify-center bg-card/80 shadow-md hover:bg-card transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRight size={24} className="text-foreground" />
        </button>
      )}
    </div>
  );
};

export default HorizontalScrollbar;
