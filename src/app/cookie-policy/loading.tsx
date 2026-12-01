"use client";

import Skeleton from "react-loading-skeleton";

export default function CookieLoading() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-6 pb-24 pt-32">
      <Skeleton width={160} height={36} borderRadius={999} />
      <Skeleton width="60%" height={42} />
      <Skeleton count={8} height={16} />
    </div>
  );
}
