import React from "react";

interface AdSlotProps {
  position: "hero" | "content" | "faq" | "footer";
  className?: string;
}

/**
 * AdSlot intentionally renders nothing until specific manual ad unit IDs are configured.
 * Google AdSense verification and Auto Ads are handled cleanly via the script tag in layout.tsx.
 * Never render empty placeholder boxes ("Ad - Below Hero") on live pages.
 */
export default function AdSlot(_props: AdSlotProps) {
  return null;
}
