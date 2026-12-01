"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BRAND } from "@/data/brand";
import { useApp } from "@/components/providers/AppProviders";
import { cn } from "@/lib/cn";

export function SplashScreen() {
  const { dict } = useApp();
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 550);

    const unmountTimer = window.setTimeout(() => {
      setPhase("done");
    }, 880);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  const isExiting = phase === "exiting";

  return (
    <motion.div
      key="cg-splash-screen"
      aria-hidden="true"
      initial={false}
      animate={
        isExiting
          ? { opacity: 0, y: "-4%" }
          : { opacity: 1, y: 0 }
      }
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#161012] px-6 text-[#F7F1EE]",
        isExiting && "pointer-events-none"
      )}
    >
      {/* Subtle Wine & Champagne Radial Aura */}
      <div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(110,30,50,0.52) 0%, rgba(197,155,95,0.18) 45%, rgba(22,16,18,0) 72%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <motion.div
          initial={false}
          animate={{ scale: isExiting ? 0.96 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/15 bg-[#21181B] p-3 shadow-2xl"
        >
          {imgError ? (
            <svg
              viewBox="0 0 64 64"
              className="h-14 w-14 text-[#D4AD73]"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="2"
              />
              <text
                x="32"
                y="39"
                textAnchor="middle"
                fill="currentColor"
                fontSize="22"
                fontFamily="Georgia, serif"
              >
                CG
              </text>
            </svg>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={BRAND.assets.faviconEmblem}
              alt={BRAND.name}
              width={76}
              height={76}
              decoding="async"
              onError={() => setImgError(true)}
              className="h-full w-full object-contain"
            />
          )}
        </motion.div>

        <div className="text-center">
          <p className="font-serif-editorial text-2xl tracking-wide text-[#F7F1EE] sm:text-3xl">
            {BRAND.name}
          </p>
          <p className="mt-1.5 text-xs tracking-[0.22em] text-[#D4AD73] uppercase">
            {dict.splashSubtitle}
          </p>
        </div>

        {/* Smooth Progress Shimmer */}
        <div className="mt-2 h-[3px] w-44 overflow-hidden rounded-full bg-white/15">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full rounded-full"
            style={{
              background:
                "linear-gradient(90deg, #6E1E32 0%, #C59B5F 60%, #F7F1EE 100%)",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
