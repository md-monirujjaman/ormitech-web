"use client";

import { trackShopOrder } from "@/lib/shop";
import TrackOrder from "./TrackOrder";

export default function ShopTrack({ slug }) {
  return <TrackOrder find={(number, phone) => trackShopOrder(slug, number, phone)} />;
}
