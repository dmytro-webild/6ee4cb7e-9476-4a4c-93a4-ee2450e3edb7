import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TypewriterText from "@/components/showcase/TypewriterText";
import CardCylinder from "@/components/animation/CardCylinder";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };
type HeroImage = { imageSrc: string; imageAlt?: string };

type HeroBadgeCenteredProps = {
  badge?: { label?: string; text: string; href?: string };
  title?: string;
  titleMuted?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  images?: HeroImage[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_IMAGES: HeroImage[] = [
  { imageSrc: "photo://business financial statistics on desk", imageAlt: "Business person hand holding financial statistics displayed on desk" },
  { imageSrc: "photo://code editor software on computer monitor", imageAlt: "Debugging software programming language displayed on computer display" },
  { imageSrc: "photo://wooden desk with laptop and office chair", imageAlt: "Wood desk with laptop and chair" },
  { imageSrc: "photo://developer working on laptop at office", imageAlt: "Close up of manager working on laptop computer" },
  { imageSrc: "photo://design drafts and rulers on drawing table", imageAlt: "Close-up drafts and rulers" },
  { imageSrc: "photo://developer coding in dark office room", imageAlt: "Working in dark room" },
  { imageSrc: "photo://audio mixer recording studio equipment", imageAlt: "Digital mixer in a recording studio" },
  { imageSrc: "photo://software technician working on computer", imageAlt: "Software technician working on system security" },
];

const HeroBadgeCentered = ({
  badge = { label: "New", text: "Weekly reports for every client", href: "#" },
  title = "Your busywork, running on its own.",
  description = "We build and run the systems behind growing teams, so the work between your tools gets done.",
  primaryButton = { text: "Book a call", href: "#contact" },
  secondaryButton = { text: "See how it works", href: "#process" },
  images = DEFAULT_IMAGES,
  introDelay = 0,
  ariaLabel,
  className,
}: HeroBadgeCenteredProps) => {
  const reduce = useReducedMotion();
  const fade = (step: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] as const, delay: introDelay + step * 0.12 },
        };

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative flex flex-col overflow-x-clip", className)}>
      <div className="relative z-10 mx-auto flex w-[min(var(--container),40rem)] flex-col items-center pt-28 text-center lg:pt-32">
        {badge?.text && (
          <motion.a
            href={badge.href ?? "#"}
            {...fade(0)}
            className="flex max-w-full items-center gap-2 rounded-full bg-background/40 py-1.5 pl-1.5 pr-3 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_10%,transparent)]"
          >
            {badge.label && (
              <div className="kit-chip shrink-0 rounded-full px-2 py-0.5">
                <p className="text-[length:var(--text-label)] uppercase leading-tight tracking-[var(--label-tracking)]">{badge.label}</p>
              </div>
            )}
            <p className="min-w-0 truncate text-[length:var(--text-small)] leading-tight text-foreground/90">{badge.text}</p>
            <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3.5 shrink-0 text-foreground/80" />
          </motion.a>
        )}

        {(() => {
          const commaIndex = title.indexOf(",");
          const beforeText = commaIndex !== -1 ? title.slice(0, commaIndex + 1) : title;
          const initialWord = commaIndex !== -1 ? title.slice(commaIndex + 1).trim() : "built for growth";
          const words = [initialWord, "built to convert", "built for your launch"];
          return (
            <motion.div {...fade(0.5)} className="mt-5 w-full">
              <TypewriterText
                as="h1"
                before={beforeText}
                words={words}
                speed={14}
                pause={1800}
                className="text-[length:var(--text-display)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] text-foreground text-center"
                wordClassName="text-foreground"
              />
            </motion.div>
          );
        })()}

        {description && (
          <motion.p {...fade(1)} className="mt-5 max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-foreground/85">
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div {...fade(2)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary inline-flex h-11 items-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
                {primaryButton.text}
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary inline-flex h-11 items-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
                {secondaryButton.text}
              </a>
            )}
          </motion.div>
        )}
      </div>

      {images.length > 0 && (
        <motion.div {...(reduce ? {} : { initial: { opacity: 0, scale: 0.98 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1.1, ease: [0.33, 1, 0.68, 1] as const, delay: introDelay + 0.35 } })} className="pointer-events-none mt-[calc(7rem-26.7vw)] w-full pb-6 md:mt-[calc(7rem-8vw)] lg:mt-[calc(8rem-8vw)]">
          <CardCylinder
            items={images.map((image) => ({ src: image.imageSrc, alt: image.imageAlt }))}
            count={12}
            duration={70}
            edgeFade={false}
            cardClassName="rounded-[var(--radius-card)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_8%,transparent)]"
          />
        </motion.div>
      )}
    </section>
  );
};

export default HeroBadgeCentered;
