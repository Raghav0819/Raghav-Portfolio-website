import { useEffect, useCallback } from 'react';

export default function useScrollReveal() {
  const observe = useCallback(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const revealElements = document.querySelectorAll('.reveal:not(.visible)');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  useEffect(() => {
    // Initial delay to ensure all components are mounted
    const timer = setTimeout(() => {
      observe();
    }, 100);

    return () => clearTimeout(timer);
  }, [observe]);
}
