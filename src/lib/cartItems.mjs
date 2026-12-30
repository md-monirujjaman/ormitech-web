/** What a cart holds and how it changes. One line per product and choice; the API decides prices and stock. */
export const MAX_LINES = 20;
export const MAX_QUANTITY = 100;

export const lineKey = item => `${item.code.toLowerCase()}|${item.option || ""}`;

const clamp = quantity => Math.min(Math.max(Math.floor(Number(quantity)) || 1, 1), MAX_QUANTITY);

/** Stored text back into lines, dropping anything that is not one. */
export function parseCart(text) {
  try {
    const list = JSON.parse(text || "[]");
    if (!Array.isArray(list)) return [];
    return list.filter(item => item && typeof item.code === "string" && item.code).slice(0, MAX_LINES).map(item => ({ ...item, quantity: clamp(item.quantity) }));
  } catch {
    return [];
  }
}

export function addLine(items, line) {
  const key = lineKey(line);
  if (items.some(item => lineKey(item) === key)) return items.map(item => (lineKey(item) === key ? { ...item, ...line, quantity: clamp(item.quantity + line.quantity) } : item));
  return items.length >= MAX_LINES ? items : [...items, { ...line, quantity: clamp(line.quantity) }];
}

export const setQuantity = (items, key, quantity) => items.map(item => (lineKey(item) === key ? { ...item, quantity: clamp(quantity) } : item));
export const removeLine = (items, key) => items.filter(item => lineKey(item) !== key);
export const countOf = items => items.reduce((sum, item) => sum + item.quantity, 0);
