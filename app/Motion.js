'use client';
import { useEffect } from 'react';

// Adds scroll-reveal and count-up animations. Without JavaScript, or with
// reduced motion turned on, everything simply shows in its final state.
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const els = [...document.querySelectorAll('.reveal')];
    const counters = [...document.querySelectorAll('[data-count]')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      root.classList.remove('anim');
      return;
    }

    const countUp = el => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      const dur = 1200;
      const tick = now => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        if (e.target.dataset.count) countUp(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    els.forEach(el => io.observe(el));
    counters.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
