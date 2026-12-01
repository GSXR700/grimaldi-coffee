"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { BRAND } from "@/data/brand";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";

export function HeroSection() {
  const { atmosphere, dict, openBooking } = useApp();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const heroImg =
    atmosphere === "evening"
      ? BRAND.assets.heroEvening
      : BRAND.assets.heroDaylight;

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100dvh] w-full items-end overflow-hidden bg-[#161012] pb-24 pt-28 sm:pb-20 md:items-center md:pb-16"
    >
      {/* Dimensional Parallax Background Layer */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src={heroImg}
          alt={BRAND.name}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center transition-opacity duration-700"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              atmosphere === "evening"
                ? "linear-gradient(180deg, rgba(22,16,18,0.58) 0%, rgba(22,16,18,0.68) 45%, rgba(22,16,18,0.92) 100%)"
                : "linear-gradient(180deg, rgba(22,16,18,0.45) 0%, rgba(22,16,18,0.56) 50%, rgba(22,16,18,0.86) 100%)",
          }}
        />
      </motion.div>

      {/* Editorial Foreground */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6"
      >
        <div className="max-w-3xl space-y-6 text-[#F7F1EE]">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-[#E6C792] uppercase backdrop-blur-md"
          >
            <AnimatedIcon name="sparkles" size={14} />
            <span>{dict.hero.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif-editorial text-4xl leading-[1.08] font-normal tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {dict.hero.title}
          </motion.h1>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl text-base leading-relaxed text-[#E4D8DC] sm:text-lg"
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => openBooking()}
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#6E1E32] px-7 text-sm font-medium text-white shadow-lg transition-colors hover:bg-[#82243B]"
            >
              <AnimatedIcon name="calendar" size={18} />
              <span>{dict.hero.ctaBook}</span>
            </motion.button>

            <Link
              href="/#menu"
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <AnimatedIcon name="menuBook" size={18} />
              <span>{dict.hero.ctaMenu}</span>
            </Link>
          </motion.div>

          {/* Daily Opening Hours Pill */}
          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-4 text-xs text-[#D8C8CE] sm:text-sm"
          >
            <span className="inline-flex items-center gap-2 tabular-nums">
              <AnimatedIcon name="clock" size={16} className="text-[#D4AD73]" />
              {dict.hero.openDaily}
            </span>
            <span className="hidden text-white/30 sm:inline">|</span>
            <a
              href={BRAND.contact.phoneHref}
              className="inline-flex items-center gap-1.5 tabular-nums hover:text-white"
            >
              <AnimatedIcon name="call" size={15} className="text-[#D4AD73]" />
              {BRAND.contact.phoneDisplay}
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
