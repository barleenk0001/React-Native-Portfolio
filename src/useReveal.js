import { useEffect } from 'react';

// Adds .visible to .reveal / .reveal-group elements as they scroll into view.
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-group');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
