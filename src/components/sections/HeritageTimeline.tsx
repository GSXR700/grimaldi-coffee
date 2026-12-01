"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND } from "@/data/brand";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";

export function HeritageTimeline() {
  const { dict } = useApp();

  const milestones = [
    {
      year: "1925",
      title: dict.story.milestone1925Title,
      desc: dict.story.milestone1925Desc,
      icon: "coffee" as const,
      image: BRAND.assets.versiliaHeritagePhoto,
    },
    {
      year: "1925–2025",
      title: dict.story.milestoneVersiliaTitle,
      desc: dict.story.milestoneVersiliaDesc,
      icon: "location" as const,
      image: BRAND.assets.pizzeriaPhoto,
    },
    {
      year: "2026",
      title: dict.story.milestoneTodayTitle,
      desc: dict.story.milestoneTodayDesc,
      icon: "drink" as const,
      image: BRAND.assets.cocktailPhoto,
    },
  ];

  return (
    <section
      id="story"
      className="mx-auto max-w-7xl px-6 py-20 sm:py-28"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-3.5 py-1 text-xs font-medium text-[var(--cg-primary)]">
            <AnimatedIcon name="info" size={14} />
            <span>{dict.story.label}</span>
          </span>
          <h2 className="mt-4 font-serif-editorial text-3xl leading-tight sm:text-4xl lg:text-[42px]">
            {dict.story.headline}
          </h2>
        </div>

        <div className="lg:col-span-7">
          <p className="text-base leading-relaxed text-[var(--cg-on-surface-muted)] sm:text-lg">
            {dict.story.body}
          </p>
        </div>
      </div>

      {/* M3 Bento Grid (1 col mobile, 2 cols tablet, 3 cols desktop) */}
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {milestones.map((item, idx) => (
          <motion.article
            key={item.year}
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex flex-col overflow-hidden rounded-[24px] border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] transition-colors hover:border-[var(--cg-outline-strong)]"
          >
            <div className="relative h-52 w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium tracking-wider text-[#F4DEC0] backdrop-blur-md tabular-nums">
                {item.year}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2.5 text-[var(--cg-primary)]">
                <AnimatedIcon name={item.icon} size={18} />
                <h3 className="font-serif-editorial text-xl text-[var(--cg-on-surface)]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--cg-on-surface-muted)]">
                {item.desc}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
