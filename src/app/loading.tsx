"use client";

import Skeleton from "react-loading-skeleton";

export default function Loading() {
  return (
    <div className="mx-auto min-h-dvh max-w-7xl space-y-8 px-6 pb-24 pt-28">
      <Skeleton height={420} borderRadius={28} />
      <div className="grid gap-6 md:grid-cols-3">
        <Skeleton height={220} borderRadius={24} />
        <Skeleton height={220} borderRadius={24} />
        <Skeleton height={220} borderRadius={24} />
      </div>
    </div>
  );
}
