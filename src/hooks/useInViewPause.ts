import { useEffect, useRef, useState } from 'react';

/**
 * Reusable IntersectionObserver hook to pause ambient CSS animations
 * and off-screen work whenever a section or card scrolls out of view.
 */
export function useInViewPause<T extends HTMLElement>(rootMargin = '100px 0px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setInView(visible);
        if (visible) {
          el.classList.add('in-view');
        } else {
          el.classList.remove('in-view');
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}
