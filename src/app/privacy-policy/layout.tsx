import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "GDPR Art. 13 Privacy Policy for Cafè Grimaldi – GRIMALDI 2.0 S.R.L., Marina di Pietrasanta.",
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
