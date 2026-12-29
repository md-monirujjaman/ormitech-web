"use client";

import { useCallback, useSyncExternalStore } from "react";
import { parseCart } from "./cartItems.mjs";

/** A visitor's cart for one shop, kept in their own browser and shared by every open tab. */
const CHANGED = "shop-cart";
const keyOf = slug => `shop-cart:${slug}`;
const EMPTY = [];
const cache = new Map();

function read(slug) {
  let text = "";
  try {
    text = window.localStorage.getItem(keyOf(slug)) ?? "";
  } catch {
    return cache.get(slug)?.items ?? EMPTY;
  }
  if (cache.get(slug)?.text !== text) cache.set(slug, { text, items: parseCart(text) });
  return cache.get(slug).items;
}

const subscribe = listener => {
  window.addEventListener("storage", listener);
  window.addEventListener(CHANGED, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(CHANGED, listener);
  };
};

export function useCart(slug) {
  const items = useSyncExternalStore(subscribe, () => read(slug), () => EMPTY);
  const change = useCallback(
    next => {
      const value = next(read(slug));
      const text = JSON.stringify(value);
      cache.set(slug, { text, items: value });
      try {
        window.localStorage.setItem(keyOf(slug), text);
      } catch {
        /* Private mode: the cart lasts as long as the page. */
      }
      window.dispatchEvent(new Event(CHANGED));
    },
    [slug]
  );
  return [items, change];
}
