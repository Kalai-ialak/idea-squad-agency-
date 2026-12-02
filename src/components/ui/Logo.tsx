"use client";

import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/lib/config";

/**
 * Uses the supplied Idea Squad logo from /public/images/idea-squad-logo.png.
 * If that file is missing, it shows a plain text wordmark (NOT a redesigned
 * logo) so the layout still works until the real file is added.
 */
export function Logo({ height = 40 }: { height?: number }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="font-display text-lg font-bold tracking-tight text-ink"
        style={{ lineHeight: `${height}px` }}
      >
        Idea Squad
      </span>
    );
  }

  return (
    <Image
      src={siteConfig.logoSrc}
      alt="Idea Squad logo"
      width={height * 3}
      height={height}
      priority
      onError={() => setFailed(true)}
      style={{ height, width: "auto" }}
    />
  );
}
