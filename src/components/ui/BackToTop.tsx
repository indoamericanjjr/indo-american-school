import { useEffect, useState, useCallback, memo } from "react";
import { ArrowUp } from "lucide-react";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handler = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setVisible(window.scrollY > 300);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return visible ? (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 font-black rounded-full shadow-lg shadow-sky-400/25 border border-white/20 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-50 cursor-pointer"
    >
      <ArrowUp size={20} className="stroke-[2.5]" />
    </button>
  ) : null;
};

export default memo(BackToTop);


