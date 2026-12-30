"use client";

import { usePathname } from "next/navigation";

/** Hides OrmiTech's own chat widget and announcement popup and page effects on a business's own pages (/p/..., /shop/...), which is not OrmiTech's page. */
export default function MarketingOnly({ children }) {
  const pathname = usePathname();
  return pathname?.startsWith("/p/") || pathname?.startsWith("/shop/") ? null : children;
}
