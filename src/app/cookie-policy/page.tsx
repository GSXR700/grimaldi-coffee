"use client";

import Link from "next/link";
import { BRAND } from "@/data/brand";
import { formatLocalizedDate } from "@/i18n";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";

export default function CookiePolicyPage() {
  const { locale, dict, extra, openCookiePrefs } = useApp();
  const c = extra.cookiePage;

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-32">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-4 py-2 text-xs font-medium text-[var(--cg-on-surface)] hover:bg-[var(--cg-surface-container)]"
      >
        <AnimatedIcon name="arrowLeft" size={14} />
        <span>{extra.backToHome}</span>
      </Link>

      <header className="mt-8 border-b border-[var(--cg-outline)] pb-6">
        <p className="text-xs font-medium uppercase tracking-widest text-[var(--cg-primary)]">
          {c.eyebrow}
        </p>
        <h1 className="mt-2 font-serif-editorial text-4xl">{c.title}</h1>
        <p className="mt-2 text-sm text-[var(--cg-on-surface-muted)]">
          {extra.lastUpdatedLabel}: {formatLocalizedDate("2026-11-30", locale)} ·{" "}
          {BRAND.legalEntity}
        </p>
      </header>

      <div className="mt-8 space-y-7 text-sm leading-relaxed text-[var(--cg-on-surface-muted)]">
        <section className="space-y-2">
          <h2 className="font-serif-editorial text-2xl text-[var(--cg-on-surface)]">
            {c.s1Title}
          </h2>
          <p>{c.s1Body}</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif-editorial text-2xl text-[var(--cg-on-surface)]">
            {c.s2Title}
          </h2>

          <div className="rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-4">
            <h3 className="font-medium text-[var(--cg-on-surface)]">
              {c.c1Title}
            </h3>
            <p className="mt-1">{c.c1Body}</p>
          </div>

          <div className="rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-4">
            <h3 className="font-medium text-[var(--cg-on-surface)]">
              {c.c2Title}
            </h3>
            <p className="mt-1">{c.c2Body}</p>
          </div>

          <div className="rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-4">
            <h3 className="font-medium text-[var(--cg-on-surface)]">
              {c.c3Title}
            </h3>
            <p className="mt-1">{c.c3Body}</p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif-editorial text-2xl text-[var(--cg-on-surface)]">
            {c.s3Title}
          </h2>
          <p>{c.s3Body}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={openCookiePrefs}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--cg-primary)] px-5 py-2.5 text-sm font-medium text-[var(--cg-on-primary)] hover:bg-[var(--cg-primary-hover)]"
            >
              <AnimatedIcon name="settings" size={16} />
              <span>{c.manageBtn}</span>
            </button>
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--cg-primary)] underline underline-offset-4"
            >
              <AnimatedIcon name="shield" size={16} />
              <span>{dict.footer.privacyPolicy}</span>
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
