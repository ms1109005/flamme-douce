import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/** The house easing: slow out, no bounce. Matches the CSS already in use. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Scroll reveal.
 *
 * The site animated with `.animate-fade-up`, a CSS keyframe that runs on
 * mount — so every section below the fold had finished animating before the
 * reader ever reached it. These fire when the block actually arrives.
 *
 * The margin is written on two axes: a single value also shrinks the root
 * horizontally, which silently kills reveals in a left-hand column.
 */
export const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}> = ({ children, className, delay = 0, y = 28 }) => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-90px 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};

/** Reveals its children one after another. Pair with <StaggerItem>. */
export const Stagger: React.FC<{
  children: React.ReactNode;
  className?: string;
  gap?: number;
}> = ({ children, className, gap = 0.12 }) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-90px 0px' }}
    variants={{ visible: { transition: { staggerChildren: gap } } }}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduce ? {} : { opacity: 0, y: 32 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
};

/**
 * A serif headline that resolves line by line from behind a mask.
 *
 * The trigger watches the mask, never the line: a line parked at
 * translateY(110%) sits outside its own overflow-hidden parent, and
 * IntersectionObserver applies ancestor clips before reporting — so
 * `whileInView` on the line itself would never fire.
 */
export const MaskedLines: React.FC<{
  lines: React.ReactNode[];
  className?: string;
  delay?: number;
}> = ({ lines, className, delay = 0 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-70px 0px' });
  const reduce = useReducedMotion();

  return (
    <span ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={reduce ? false : { y: '112%' }}
            animate={inView || reduce ? { y: '0%' } : undefined}
            transition={{ duration: 1, delay: delay + index * 0.09, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/** Counts up once, the first time it scrolls into view. */
export const Counter: React.FC<{
  to: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}> = ({ to, suffix = '', durationMs = 1600, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-12% 0px' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    let frame = 0;
    let start: number | null = null;
    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / durationMs, 1);
      setValue(Math.round(easeOutCubic(progress) * to));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, durationMs, reduce]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString('fr-BE')}
      {suffix}
    </span>
  );
};

/** Image that drifts against the scroll inside its own frame. */
export const ParallaxImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  amount?: number;
}> = ({ src, alt, className = '', amount = 8 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={reduce ? undefined : { y }}
        className="h-[120%] w-full object-cover"
      />
    </div>
  );
};

/** Hairline progress bar in the house gold, tracking read position. */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[150] h-[2px] origin-left bg-[#c29d59]"
    />
  );
};
