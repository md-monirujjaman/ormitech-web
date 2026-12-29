"use client";

import { useState } from "react";
import { findShopOrders } from "@/lib/shop";
import { formatPrice } from "@/lib/storefront";

const STEPS = ["Ordered", "Packed", "On the way", "Delivered"];
const STAGE_OF = { pending: 0, confirmed: 1, processing: 1, shipped: 2, delivered: 3 };
const when = (at, time) => new Date(at).toLocaleString("en-GB", { day: "numeric", month: "short", ...(time ? { hour: "2-digit", minute: "2-digit" } : { year: "numeric" }), timeZone: "Asia/Dhaka" });

function Progress({ status }) {
  if (status === "cancelled") return <p className="rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-700">This order was cancelled.</p>;
  const stage = STAGE_OF[status] ?? 0;
  return (
    <ol className="grid grid-cols-4 text-center text-xs font-semibold">
      {STEPS.map((step, index) => (
        <li key={step} aria-current={index === stage ? "step" : undefined} className="relative flex flex-col items-center">
          {index > 0 && <span className={`absolute right-1/2 top-[15px] h-1 w-full ${index <= stage ? "bg-emerald-600" : "bg-neutral-200"}`} />}
          <span className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm ${index <= stage ? "bg-emerald-600 text-white" : "bg-neutral-200 text-neutral-500"}`}>{index <= stage ? "✓" : index + 1}</span>
          <span className={`mt-2 ${index <= stage ? "text-neutral-900" : "text-neutral-400"}`}>{step}</span>
        </li>
      ))}
    </ol>
  );
}

function OrderCard({ order }) {
  return (
    <li className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
      <div className="flex items-start justify-between gap-4 bg-neutral-900 px-5 py-4 text-white">
        <div>
          <p className="text-lg font-extrabold">{order.orderNumber}</p>
          <p className="text-sm text-neutral-300">Ordered {when(order.placedAt)}</p>
        </div>
        <p className="text-lg font-extrabold">{formatPrice(order.currency, order.total)}</p>
      </div>
      <div className="space-y-5 px-5 py-5">
        <Progress status={order.status} />
        <ul className="divide-y divide-neutral-100 border-y border-neutral-100 text-[15px]">
          {order.items.map((item, index) => (
            <li key={index} className="flex justify-between gap-3 py-2"><span>{item.name}</span><span className="font-semibold text-neutral-500">× {item.quantity}</span></li>
          ))}
        </ul>
        {order.parcel ? (
          <div className="rounded-xl bg-neutral-100 p-4 text-sm">
            <p className="font-semibold">{order.parcel.courier} · {order.parcel.status}</p>
            {order.parcel.events.length > 0 && (
              <ul className="mt-2 space-y-1 text-neutral-600">
                {[...order.parcel.events].reverse().map((event, index) => <li key={index}>{when(event.at, true)} · {event.status}</li>)}
              </ul>
            )}
          </div>
        ) : (
          order.status !== "cancelled" && <p className="text-sm text-neutral-600">Not handed to the courier yet. This updates once your order is on its way.</p>
        )}
      </div>
    </li>
  );
}

/** "Where is my order": one box that takes the order number or the phone number. */
export default function ShopTrack({ slug }) {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [orders, setOrders] = useState([]);

  async function look(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setOrders([]);
    try {
      const found = await findShopOrders(slug, value.trim());
      if (found.length) setOrders(found);
      else setError("No order found. Check the order number or phone number.");
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="rounded-3xl bg-neutral-100 px-5 py-8 text-center md:px-10 md:py-10">
        <span aria-hidden="true" className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-900 text-white">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></svg>
        </span>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl">Track your order</h1>
        <p className="mt-2 text-neutral-600">Enter your order number or the phone number you ordered with.</p>
        <form onSubmit={look} className="mt-6 flex flex-col gap-2 sm:flex-row">
          <input value={value} onChange={event => setValue(event.target.value)} required minLength={4} maxLength={40} placeholder="Order number or phone number" aria-label="Order number or phone number" className="min-w-0 flex-1 rounded-xl bg-white px-4 py-3.5 text-base ring-1 ring-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-900" />
          <button type="submit" disabled={busy} className="rounded-xl bg-neutral-900 px-8 py-3.5 font-bold text-white disabled:opacity-60">{busy ? "Looking…" : "Track"}</button>
        </form>
        {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
      </section>
      {orders.length > 0 && <ul className="mt-5 space-y-4" role="status">{orders.map(order => <OrderCard key={order.orderNumber} order={order} />)}</ul>}
    </>
  );
}
