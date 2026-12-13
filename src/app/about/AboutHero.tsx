"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function AboutHero() {
  const shouldReduceMotion = useReducedMotion();

  const motionTransition = (delay: number, duration = 0.5) =>
    shouldReduceMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_EDITORIAL };

  return (
    <section
      className="relative w-full bg-[#1C1611] text-[#FBF9F4] overflow-hidden flex flex-col lg:justify-center lg:min-h-[660px] lg:h-[min(92vh,840px)]"
      aria-label="About Blak Meyd"
    >
      {/* ── TOP NAVBAR SCRIM FOR LEGIBILITY ── */}
      <div
        className="absolute top-0 inset-x-0 h-28 sm:h-32 z-10 bg-gradient-to-b from-[#14100C]/80 via-[#14100C]/30 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* ── EDITORIAL CONTENT COLUMN ── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-28 pb-8 sm:pt-32 sm:pb-10 lg:pt-28 lg:pb-16">
        <div className="max-w-lg lg:max-w-[440px] xl:max-w-[510px]">
          {/* Eyebrow */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={motionTransition(0.05, 0.45)}
            className="flex items-center gap-4 mb-5 sm:mb-6"
          >
            <span className="font-general-sans text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#FBF9F4]/85 whitespace-nowrap">
              ABOUT BLAK MEYD
            </span>
            <span
              className="h-[1px] w-16 sm:w-24 bg-[#B98A2E]/85"
              aria-hidden="true"
            />
          </motion.div>

          {/* Static Editorial Heading */}
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={motionTransition(0.12, 0.55)}
            className="font-fraunces text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] font-normal leading-[1.02] tracking-tight text-[#FBF9F4]"
          >
            <span>Our </span>
            <span className="italic text-[#B98A2E]">Story.</span>
          </motion.h1>

          {/* Supporting Narrative */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={motionTransition(0.24, 0.5)}
            className="mt-5 sm:mt-6 font-general-sans text-sm sm:text-[15.5px] text-[#FBF9F4]/85 font-light leading-[1.7] max-w-[27rem]"
          >
            A Ghanaian fashion atelier creating bespoke pieces that celebrate
            individuality, heritage and modern elegance for life&apos;s most
            meaningful moments.
          </motion.p>

          {/* Primary & Order CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={motionTransition(0.36, 0.45)}
            className="mt-8 sm:mt-9 flex flex-row flex-nowrap items-center gap-2.5 sm:gap-4"
          >
            <Link
              href="/book"
              className="group inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-6 py-3.5 sm:py-4 bg-[#B98A2E] hover:bg-[#FBF9F4] text-[#15150F] text-[10px] sm:text-[11px] lg:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.18em] uppercase transition-colors duration-300 rounded-[2px] shadow-lg whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF9F4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1611]"
            >
              <span>BOOK A CONSULTATION</span>
              <span
                aria-hidden="true"
                className="text-xs sm:text-sm leading-none transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>

            <Link
              href="/order"
              className="group inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-6 py-3.5 sm:py-4 border border-[#B98A2E] text-[#FBF9F4] hover:bg-[#B98A2E] hover:text-[#15150F] text-[10px] sm:text-[11px] lg:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.18em] uppercase transition-colors duration-300 rounded-[2px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF9F4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1611]"
            >
              <span>ORDER A GARMENT</span>
              <span
                aria-hidden="true"
                className="text-xs sm:text-sm leading-none text-[#B98A2E] group-hover:text-[#15150F] transition-all duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── BRIDAL PHOTOGRAPHY (STACKED ON MOBILE, PROMINENT ON RIGHT FOR DESKTOP) ── */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:left-[8%] xl:left-0 z-0 overflow-hidden">
        <Image
          src="/images/blackmeyd/photo_12_2026-10-12_10-55-19.jpg"
          alt="Blak Meyd bridal party in ivory satin robes holding bouquets beside the bride"
          fill
          preload
          quality={95}
          sizes="100vw"
          className="object-cover object-[center_18%] lg:object-[center_16%]"
        />

        {/* Mobile top edge blend into warm charcoal-brown text container */}
        <div
          className="lg:hidden absolute top-0 inset-x-0 h-16 z-[1] bg-gradient-to-b from-[#1C1611] via-[#1C1611]/45 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Subtle bottom edge vignette */}
        <div
          className="absolute bottom-0 inset-x-0 h-16 lg:h-24 z-[1] bg-gradient-to-t from-[#14100C]/50 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Desktop directional warm charcoal-brown gradient across full hero width */}
      <div
        className="hidden lg:block absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, #1C1611 0%, #251E18 26%, rgba(37, 30, 24, 0.92) 39%, rgba(28, 22, 17, 0.42) 51%, rgba(28, 22, 17, 0) 65%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle warm gold/amber ambient lift behind left typography */}
      <div
        className="hidden lg:block absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_22%_45%,rgba(185,138,46,0.06),transparent_55%)]"
        aria-hidden="true"
      />
    </section>
  );
}
