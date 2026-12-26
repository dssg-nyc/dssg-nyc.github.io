import { useEffect } from 'react';

// Each section rises and fades in as it enters the screen. Sections already on
// screen are left alone, so nothing flashes on load, and nothing is hidden
// unless this code is running to show it again.
const TARGETS = [
  '.App > main > section',
  '.App > section:not(.impact-carousel)',
  '.portfolio-page > section:not(.impact-carousel)',
  '.events-page > section',
  '.legal-page > section',
  '.blog-post-summary',
  '.modern-footer',
].join(',');

export default function useSectionReveal(pathname) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const show = (element) => {
      element.classList.add('reveal-in');
      // Drop both classes afterwards so no transform is left on the section.
      window.setTimeout(() => element.classList.remove('reveal', 'reveal-in'), 600);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          observer.unobserve(target);
          show(target);
        }
      }
    }, { rootMargin: '0px 0px -40px 0px' });

    const hidden = [...document.querySelectorAll(TARGETS)]
      .filter((element) => element.getBoundingClientRect().top > window.innerHeight);
    hidden.forEach((element) => {
      element.classList.add('reveal');
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      hidden.forEach((element) => element.classList.remove('reveal', 'reveal-in'));
    };
  }, [pathname]);
}
