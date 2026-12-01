"use client";

import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/brand";
import { useApp } from "@/components/providers/AppProviders";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";

export function Footer() {
  const { dict, extra, openCookiePrefs, openLanguageModal } = useApp();

  return (
    <div className="px-2.5 pb-2.5 sm:px-4 sm:pb-4">
      <footer className="overflow-hidden rounded-[20px] border border-white/10 bg-[#1B0E12] pb-28 pt-16 text-[#F7F1EE] shadow-lg md:pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Vertical White Logo */}
            <div className="flex flex-col items-center space-y-4 text-center md:items-start md:text-left">
              <Image
                src={BRAND.assets.logoVerticalWhite}
                alt={BRAND.name}
                width={230}
                height={96}
                style={{ width: "auto" }}
                className="h-24 w-auto object-contain"
              />
              <p className="max-w-xs text-sm leading-relaxed text-[#C9B8BE]">
                {dict.footer.tagline}
              </p>
              <div className="flex items-center justify-center gap-3 pt-1 md:justify-start">
              <a
                href={BRAND.contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F7F1EE] transition-colors hover:border-[#C59B5F] hover:text-[#C59B5F]"
              >
                <AnimatedIcon name="instagram" size={18} animation="tilt" />
              </a>
              <a
                href={BRAND.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F7F1EE] transition-colors hover:border-[#C59B5F] hover:text-[#C59B5F]"
              >
                <AnimatedIcon name="whatsapp" size={18} animation="tilt" />
              </a>
              <button
                type="button"
                onClick={openLanguageModal}
                aria-label={dict.nav.language}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F7F1EE] transition-colors hover:border-[#C59B5F] hover:text-[#C59B5F]"
              >
                <AnimatedIcon name="globe" size={18} animation="tilt" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-medium text-[#D4AD73]">
              {dict.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8C8CE]">
              <li>
                <Link href="/#story" className="hover:text-white">
                  {dict.nav.story}
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="hover:text-white">
                  {dict.nav.menu}
                </Link>
              </li>
              <li>
                <Link href="/#events" className="hover:text-white">
                  {dict.nav.events}
                </Link>
              </li>
              <li>
                <Link href="/#location" className="hover:text-white">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacts & Hours */}
          <div>
            <h3 className="text-sm font-medium text-[#D4AD73]">
              {dict.footer.contactsTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8C8CE]">
              <li className="flex items-start gap-2.5">
                <AnimatedIcon
                  name="location"
                  size={16}
                  className="mt-0.5 text-[#D4AD73]"
                />
                <span>{BRAND.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <AnimatedIcon name="clock" size={16} className="text-[#D4AD73]" />
                <span>
                  {extra.hoursDays} {BRAND.hours.lunch} | {BRAND.hours.dinner}
                </span>
              </li>
              <li>
                <a
                  href={BRAND.contact.phoneHref}
                  className="flex items-center gap-2.5 tabular-nums hover:text-white"
                >
                  <AnimatedIcon name="call" size={16} className="text-[#D4AD73]" />
                  <span>{BRAND.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.contact.emailHref}
                  className="flex items-center gap-2.5 hover:text-white"
                >
                  <AnimatedIcon name="mail" size={16} className="text-[#D4AD73]" />
                  <span>{BRAND.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & GDPR */}
          <div>
            <h3 className="text-sm font-medium text-[#D4AD73]">
              {dict.footer.legalTitle}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#D8C8CE]">
              <p className="font-medium text-white">{BRAND.legalEntity}</p>
              <p className="text-xs leading-relaxed text-[#B9A5AC] tabular-nums">
                P.IVA / C.F. {BRAND.vatNumber}
                <br />
                EU VAT {BRAND.euVat} · REA {BRAND.rea}
              </p>
              <ul className="space-y-2 pt-2">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="inline-flex items-center gap-1.5 hover:text-white"
                  >
                    <AnimatedIcon name="shield" size={14} />
                    <span>{dict.footer.privacyPolicy}</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookie-policy"
                    className="inline-flex items-center gap-1.5 hover:text-white"
                  >
                    <AnimatedIcon name="cookie" size={14} />
                    <span>{dict.footer.cookiePolicy}</span>
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openCookiePrefs}
                    className="inline-flex items-center gap-1.5 text-left text-[#D4AD73] hover:text-white"
                  >
                    <AnimatedIcon name="settings" size={14} />
                    <span>{dict.footer.cookiePreferences}</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A59198] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND.legalEntity} · {BRAND.name}.{" "}
            {dict.footer.rightsReserved}
          </p>
          <p className="tabular-nums">
            {BRAND.coordinates.lat.toFixed(4)}° N,{" "}
            {BRAND.coordinates.lng.toFixed(4)}° E · Marina di Pietrasanta
          </p>
        </div>
        </div>
      </footer>
    </div>
  );
}
