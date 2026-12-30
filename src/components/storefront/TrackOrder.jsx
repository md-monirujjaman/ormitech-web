"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/storefront";

const STEPS = ["Ordered", "Packed", "On the way", "Delivered"];
const label = "text-[11px] font-semibold uppercase tracking-wider text-neutral-500";
const input = "mt-1.5 w-full rounded-xl bg-neutral-100 px-3.5 py-3 text-base text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900";

const STAGE_OF = { pending: 0, confirmed: 1, processing: 1, shipped: 2, delivered: 3 };

/** "Where is my order": the order number and phone it was placed with, and what is known: status, courier, tracking id and updates. */
export default function TrackOrder({ find, placed }) {
  const [number, setNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (placed?.orderNumber) setNumber(placed.orderNumber);
  }, [placed]);

  async function look(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const found = await find(number, phone);
      if (found) setResult(found);
      else setError("We could not find an order with that number and phone.");
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  const stage = result ? (result.status === "cancelled" ? -1 : (STAGE_OF[result.status] ?? 0)) : 0;
  return (
    <section className="rounded-2xl bg-neutral-100 p-4" aria-label="Track your order">
      <p className={label}>Track your order</p>
      <form onSubmit={look} className="mt-3 grid grid-cols-2 gap-3">
        <input className={`${input} !bg-white`} value={number} onChange={event => setNumber(event.target.value)} required placeholder="Order number" aria-label="Order number" autoCapitalize="characters" />
        <input className={`${input} !bg-white`} value={phone} onChange={event => setPhone(event.target.value)} required inputMode="tel" placeholder="Phone used" aria-label="Phone number used for the order" autoComplete="tel" />
        <button type="submit" disabled={busy} className="col-span-2 rounded-xl bg-neutral-900 py-3 font-bold text-white disabled:opacity-60">{busy ? "Looking…" : "Track"}</button>
      </form>
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
      {result && (
        <div className="mt-4" role="status">
          <p className="font-bold">{result.orderNumber} · {formatPrice(result.currency, result.total)}</p>
          <p className="text-sm text-neutral-600">{result.items.map(item => `${item.name} × ${item.quantity}`).join(", ")}</p>
          {stage === -1 ? (
            <p className="mt-3 font-semibold text-red-700">This order was cancelled.</p>
          ) : (
            <ol className="mt-4 grid grid-cols-4 text-center text-xs text-neutral-600">
              {STEPS.map((step, index) => (
                <li key={step} className="relative flex flex-col items-center">
                  <span className={`z-10 h-3 w-3 rounded-full border-2 ${index <= stage ? "border-emerald-700 bg-emerald-700" : "border-neutral-400 bg-white"}`} />
                  {index < STEPS.length - 1 && <span className={`absolute left-1/2 top-[5px] h-px w-full ${index < stage ? "bg-emerald-700" : "bg-neutral-300"}`} />}
                  <span className="mt-1.5">{step}</span>
                </li>
              ))}
            </ol>
          )}
          {result.parcel ? (
            <div className="mt-4 rounded-xl bg-white p-3 text-sm">
              <p className="font-semibold">{result.parcel.courier}{result.parcel.trackingId ? ` · Tracking ${result.parcel.trackingId}` : ""}</p>
              <p className="text-neutral-600">Status: {result.parcel.status}</p>
              {result.parcel.events.length > 0 && (
                <ul className="mt-2 space-y-1 border-t border-neutral-200 pt-2">
                  {[...result.parcel.events].reverse().map((entry, index) => (
                    <li key={index}>
                      <span className="text-neutral-500">{new Date(entry.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" })}</span> · {entry.message || entry.status}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            stage !== -1 && <p className="mt-3 text-sm text-neutral-600">Not handed to the courier yet. This updates once your order is on its way.</p>
          )}
        </div>
      )}
    </section>
  );
}
