"use client";

import { track } from "@vercel/analytics";

type Placement = "desktop_nav" | "mobile_nav" | "footer";

export default function ShopArkansasLink({ placement, className, onNavigate }: { placement: Placement; className?: string; onNavigate?: () => void; }) {
  return (
    <a
      href="https://natural-state-illustrated.printify.me/"
      className={className}
      onClick={() => {
        try { track("shop_arkansas_click", { site: "glenwood", placement }); } catch { /* Never interrupt the store link. */ }
        onNavigate?.();
      }}
    >
      Shop Arkansas
    </a>
  );
}
