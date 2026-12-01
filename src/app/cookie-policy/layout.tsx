import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Informativa sull'utilizzo dei cookie, Google Analytics 4 (G-DM2FS9P2QH), MapLibre GL e preferenze di consenso GDPR per Cafè Grimaldi.",
};

export default function CookiePolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
