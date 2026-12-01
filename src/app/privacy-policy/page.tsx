"use client";

import Link from "next/link";
import { BRAND } from "@/data/brand";
import { formatLocalizedDate } from "@/i18n";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";

export default function PrivacyPolicyPage() {
  const { locale, extra } = useApp();
  const p = extra.privacyPage;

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
          {p.eyebrow}
        </p>
        <h1 className="mt-2 font-serif-editorial text-4xl">{p.title}</h1>
        <p className="mt-2 text-sm text-[var(--cg-on-surface-muted)]">
          {extra.lastUpdatedLabel}: {formatLocalizedDate("2026-11-30", locale)}
        </p>
      </header>

      <div className="mt-8 space-y-7 text-sm leading-relaxed text-[var(--cg-on-surface-muted)]">
        <section className="space-y-2">
          <h2 className="font-serif-editorial text-2xl text-[var(--cg-on-surface)]">
            {p.s1Title}
          </h2>
          <p>{p.s1Body}</p>
          <p>
            <a
              href={BRAND.contact.emailHref}
              className="text-[var(--cg-primary)] underline"
            >
              {BRAND.contact.email}
            </a>{" "}
            ·{" "}
            <a
              href={BRAND.contact.phoneHref}
              className="text-[var(--cg-primary)] underline tabular-nums"
            >
              {BRAND.contact.phoneDisplay}
            </a>
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif-editorial text-2xl text-[var(--cg-on-surface)]">
            {p.s2Title}
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-[var(--cg-on-surface)]">
                {p.s2Item1Title}
              </strong>{" "}
              {p.s2Item1Body}
            </li>
            <li>
              <strong className="text-[var(--cg-on-surface)]">
                {p.s2Item2Title}
              </strong>{" "}
              {p.s2Item2Body}
            </li>
            <li>
              <strong className="text-[var(--cg-on-surface)]">
                {p.s2Item3Title}
              </strong>{" "}
              {p.s2Item3Body}
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif-editorial text-2xl text-[var(--cg-on-surface)]">
            {p.s3Title}
          </h2>
          <p>{p.s3Body}</p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif-editorial text-2xl text-[var(--cg-on-surface)]">
            {p.s4Title}
          </h2>
          <p>{p.s4Body}</p>
        </section>

        <div className="pt-4">
          <Link
            href="/cookie-policy"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--cg-primary)] underline underline-offset-4"
          >
            <AnimatedIcon name="cookie" size={16} />
            <span>{p.seeCookiePolicy}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
