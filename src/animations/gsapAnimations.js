import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Reveal a timeline item from left/right
export const revealTimelineItem = (element, direction = 'left') => {
  const x = direction === 'left' ? -80 : 80;
  return gsap.fromTo(
    element,
    { opacity: 0, x },
    {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        once: true,
      },
    }
  );
};

// Stagger reveal children
export const staggerReveal = (container, childSelector, options = {}) => {
  const elements = container.querySelectorAll(childSelector);
  return gsap.fromTo(
    elements,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: options.stagger || 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start: options.start || 'top 80%',
        once: true,
      },
    }
  );
};

// Parallax element on scroll
export const parallaxOnScroll = (element, yPercent = 30) => {
  return gsap.to(element, {
    yPercent: -yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
};

// Horizontal scroll
export const horizontalScroll = (wrapper, innerElements) => {
  const totalWidth = innerElements.scrollWidth;
  return gsap.to(innerElements, {
    x: () => -(totalWidth - wrapper.offsetWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: wrapper,
      start: 'top top',
      end: () => `+=${totalWidth}`,
      scrub: 1,
      pin: true,
    },
  });
};

// Magnetic button effect
export const addMagneticEffect = (element, strength = 0.4) => {
  const handleMouseMove = (e) => {
    const rect = element.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    gsap.to(element, { x, y, duration: 0.3, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    gsap.to(element, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
  };

  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    element.removeEventListener('mousemove', handleMouseMove);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
};

// 3D tilt effect
export const add3DTilt = (element, maxTilt = 15) => {
  const handleMouseMove = (e) => {
    const rect = element.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -maxTilt;
    const rotateY = (x - 0.5) * maxTilt;
    gsap.to(element, {
      rotationX: rotateX,
      rotationY: rotateY,
      transformPerspective: 1000,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(element, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    element.removeEventListener('mousemove', handleMouseMove);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
};

// Text split animation
export const animateTextChars = (element, delay = 0) => {
  const text = element.textContent;
  element.innerHTML = text
    .split('')
    .map((char) => `<span style="display:inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
    .join('');

  return gsap.fromTo(
    element.querySelectorAll('span'),
    { opacity: 0, y: 40, rotationX: -90 },
    {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 0.6,
      stagger: 0.03,
      ease: 'back.out(1.7)',
      delay,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        once: true,
      },
    }
  );
};

// Draw SVG path
export const drawSVGPath = (path) => {
  const length = path.getTotalLength();
  path.style.strokeDasharray = length;
  path.style.strokeDashoffset = length;

  return gsap.to(path, {
    strokeDashoffset: 0,
    duration: 2,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: path,
      start: 'top 80%',
      once: true,
    },
  });
};
