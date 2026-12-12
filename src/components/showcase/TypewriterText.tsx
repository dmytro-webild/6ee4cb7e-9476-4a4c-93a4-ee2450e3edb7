"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TypewriterTextProps = {
  before?: string;
  words: string[];
  after?: string;
  speed?: number;
  type?: "natural" | "linear";
  pause?: number;
  as?: "h1" | "h2" | "h3" | "p";
  autoRotate?: boolean;
  className?: string;
  wordClassName?: string;
};

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const charDelay = (char: string, base: number, natural: boolean) => {
  if (!natural) return base;
  let delay = base + Math.random() * 50 - 15;
  if (char === " ") delay += Math.random() * 30 - 10;
  else if (",;:".includes(char)) delay += 80 + Math.random() * 60;
  else if (".!?".includes(char)) delay += 140 + Math.random() * 80;
  if (Math.random() < 0.1) delay += 50 + Math.random() * 70;
  return Math.max(10, delay);
};

const TypewriterText = ({
  before,
  words,
  after,
  speed = 15,
  type = "natural",
  pause = 1600,
  as: Tag = "h2",
  autoRotate = true,
  className,
  wordClassName,
}: TypewriterTextProps) => {
  const slotRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const shouldAnimate = autoRotate && !reducedMotion();
  const [text, setText] = useState(() => (!shouldAnimate ? (words[0] ?? "") : ""));
  const [typing, setTyping] = useState(() => shouldAnimate);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot || !words.length || !shouldAnimate) return;
    const base = 1000 / Math.max(speed, 1);
    let timer = 0;
    let wordIndex = 0;
    let length = 0;
    let erasing = false;

    const tick = () => {
      const word = words[wordIndex];
      if (!erasing) {
        length += 1;
        setText(word.slice(0, length));
        if (length < word.length) {
          timer = window.setTimeout(tick, charDelay(word[length - 1], base, type === "natural"));
          return;
        }
        setTyping(false);
        if (words.length < 2) return;
        erasing = true;
        timer = window.setTimeout(() => {
          setTyping(true);
          tick();
        }, pause);
        return;
      }
      length -= 1;
      setText(word.slice(0, length));
      if (length > 0) {
        timer = window.setTimeout(tick, base * 0.5);
        return;
      }
      erasing = false;
      wordIndex = (wordIndex + 1) % words.length;
      timer = window.setTimeout(tick, base * 4);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        tick();
      },
      { threshold: 0.2 },
    );
    observer.observe(slot);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [words, speed, type, pause, shouldAnimate]);

  useLayoutEffect(() => {
    const slot = slotRef.current;
    const inner = innerRef.current;
    if (slot && inner) slot.style.width = `${inner.offsetWidth}px`;
  }, [text]);

  useEffect(() => {
    if (typing) return;
    const blink = cursorRef.current?.animate(
      [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0, offset: 0.5 }, { opacity: 0 }],
      { duration: 1000, iterations: Infinity },
    );
    return () => blink?.cancel();
  }, [typing]);

  const placeholderWords = words.length ? words : [""];

  return (
    <Tag
      aria-label={[before, words[0], after].filter(Boolean).join(" ")}
      className={cn("relative leading-[1.05] tracking-[-0.02em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight,400)]", className)}
    >
      {/* Height lock placeholder grid: forces Tag to always take the maximum height required by any word */}
      <span className="grid invisible select-none pointer-events-none" aria-hidden="true">
        {placeholderWords.map((w, idx) => (
          <span key={idx} className="[grid-area:1/1]">
            {before && `${before} `}
            <em className={cn("inline-block whitespace-nowrap not-italic", wordClassName)}>
              <em className="inline-block pr-[0.125em] not-italic">
                {w}
                <span className="ml-[0.0625em] inline-block h-[0.825em] w-[0.0625em] bg-transparent align-[-0.05em]" />
              </em>
            </em>
            {after && ` ${after}`}
          </span>
        ))}
      </span>

      {/* Active visible text overlay positioned exactly inside reserved area */}
      <span className="absolute inset-0">
        {before && `${before} `}
        <em
          ref={slotRef}
          aria-hidden="true"
          className={cn("inline-block whitespace-nowrap text-left not-italic transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", wordClassName)}
        >
          <em ref={innerRef} className="inline-block pr-[0.125em] not-italic">
            {text}
            <span ref={cursorRef} className="ml-[0.0625em] inline-block h-[0.825em] w-[0.0625em] bg-current align-[-0.05em]" />
          </em>
        </em>
        {after && ` ${after}`}
      </span>
    </Tag>
  );
};

export default TypewriterText;
