import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);

  const {
    from = { opacity: 0, y: 60 },
    to = { opacity: 1, y: 0 },
    duration = 1,
    delay = 0,
    ease = 'power3.out',
    start = 'top 85%',
    stagger = 0,
    selector = null,
  } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const targets = selector ? element.querySelectorAll(selector) : element;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        from,
        {
          ...to,
          duration,
          delay,
          ease,
          stagger,
          scrollTrigger: {
            trigger: element,
            start,
            once: true,
          },
        }
      );
    }, element);

    return () => ctx.revert();
  }, []);

  return ref;
};

export const useScrollRevealChildren = (selector, options = {}) => {
  const ref = useRef(null);

  const {
    from = { opacity: 0, y: 50 },
    to = { opacity: 1, y: 0 },
    duration = 0.8,
    stagger = 0.15,
    ease = 'power3.out',
    start = 'top 80%',
  } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const children = element.querySelectorAll(selector);
    if (!children.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(children, from, {
        ...to,
        duration,
        stagger,
        ease,
        scrollTrigger: {
          trigger: element,
          start,
          once: true,
        },
      });
    }, element);

    return () => ctx.revert();
  }, [selector]);

  return ref;
};
