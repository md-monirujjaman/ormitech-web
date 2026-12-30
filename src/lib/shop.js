import { cache } from "react";
import { apiUrl } from "@/data/site";

/**
 * A business's public shop, from the OrmiTech API. Catalogue reads are shared between visitors and kept for a minute, so a busy shop
 * costs the API one request a minute per page, not one per visitor. Ordering always uses the API's own price and stock.
 */
const FRESH_SECONDS = 60;

const safeDecode = value => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

/** Route params arrive percent-encoded for names that are not plain letters. */
export const fromRoute = value => safeDecode(String(value ?? ""));

export const shopPath = (slug, ...parts) => ["/shop", slug, ...parts].map((part, index) => (index === 0 ? part : encodeURIComponent(part))).join("/");

async function read(path) {
  const response = await fetch(`${apiUrl}/api/v1/public/shop/${path}`, { headers: { Accept: "application/json" }, next: { revalidate: FRESH_SECONDS } });
  if (response.status === 404 || response.status === 400 || response.status === 422) return null;
  if (!response.ok) throw new Error(`The shop API answered ${response.status}`);
  return (await response.json())?.data ?? null;
}

// `cache`: the layout and the page both ask for the shop during one view.
export const getShop = cache(slug => read(encodeURIComponent(slug)));

export function getShopProducts(slug, { page = 1, ...filters } = {}) {
  const query = new URLSearchParams({ page: String(page), ...Object.fromEntries(Object.entries(filters).filter(([, value]) => value)) });
  return read(`${encodeURIComponent(slug)}/products?${query}`);
}

export const getShopProductToken = async (slug, code) => (await read(`${encodeURIComponent(slug)}/products/${encodeURIComponent(code)}`))?.token ?? null;

/** Orders matching an order number or a phone number; empty when there are none. */
export async function findShopOrders(slug, value) {
  const response = await fetch(`${apiUrl}/api/v1/public/shop/${encodeURIComponent(slug)}/track`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query: value })
  });
  const body = await response.json().catch(() => null);
  if (response.status === 404) return [];
  if (!response.ok) throw new Error(body?.error?.details?.[0]?.messages?.[0] || body?.error?.message || body?.message || "Could not look that up. Try again.");
  return body.data.orders;
}

async function post(slug, path, body) {
  let response;
  try {
    response = await fetch(`${apiUrl}/api/v1/public/shop/${encodeURIComponent(slug)}/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body)
    });
  } catch {
    // Not sent again by itself: an order without a chat would be placed twice.
    throw new Error("ইন্টারনেট সংযোগে সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।");
  }
  const answer = await response.json().catch(() => null);
  if (!response.ok) throw new Error(answer?.error?.details?.[0]?.messages?.[0] || answer?.error?.message || answer?.message || "Something went wrong. Please try again.");
  return answer.data;
}

export const quoteCart = (slug, cart) => post(slug, "cart", cart);
export const placeCartOrder = (slug, order) => post(slug, "orders", order);
