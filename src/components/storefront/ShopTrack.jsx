"use client";

import { useEffect, useRef, useState } from "react";
import { Bike, Box, Truck } from "./DeliveryArt";
import { findShopOrders } from "@/lib/shop";
import { formatPrice } from "@/lib/storefront";

const STEPS = ["Ordered", "At the hub", "On the truck", "Out for delivery", "Delivered"];
const NOTES = ["We have your order", "Your parcel is being packed at the hub", "The truck is carrying your parcel", "The rider is on the way to your home", "Delivered to your home"];
const STATUS_STEP = { pending: 0, confirmed: 1, processing: 1, shipped: 2, delivered: 4 };
const PARCEL_STEP = { booked: 1, picked_up: 2, in_transit: 2, out_for_delivery: 3, delivered: 4 };
const when = (at, time) => new Date(at).toLocaleString("en-GB", { day: "numeric", month: "short", ...(time ? { hour: "2-digit", minute: "2-digit" } : { year: "numeric" }), timeZone: "Asia/Dhaka" });

/** The furthest step the order or its parcel has really reached. */
function stepOf(order) {
  if (order.status === "delivered") return 4;
  return Math.max(STATUS_STEP[order.status] ?? 0, PARCEL_STEP[order.parcel?.stage] ?? 0);
}
const isOpen = order => order.status !== "delivered" && order.status !== "cancelled";

/** The picture standing at each step: the shop's parcel, the hub, the truck's stop, the rider and the home. */
function Station({ index }) {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
      {index === 0 && <><rect x="7" y="12" width="26" height="22" rx="2" fill="#d97706" /><path d="M7 12l4-5h18l4 5z" fill="#f59e0b" /><path d="M20 7v27" stroke="#fde68a" strokeWidth="4" /></>}
      {index === 1 && <><path d="M4 15L20 6l16 9v4H4z" fill="#dc2626" /><path d="M6 19h28v16H6z" fill="#e5e7eb" /><path d="M11 23h18v12H11z" fill="#374151" /><Box x={13} y={27} size={8} /><Box x={21} y={27} size={8} /></>}
      {index === 2 && <><ellipse cx="20" cy="34" rx="11" ry="3" fill="#374151" /><path d="M20 4c-6.6 0-11 4.8-11 11 0 8 11 18 11 18s11-10 11-18c0-6.2-4.4-11-11-11z" fill="#dc2626" /><circle cx="20" cy="15" r="4.5" fill="#fff" /></>}
      {index === 3 && <><g transform="translate(4 7)"><rect x="0" y="0" width="14" height="13" rx="2" fill="#d97706" /></g><circle cx="11" cy="30" r="6" fill="none" stroke="#1f2937" strokeWidth="3" /><circle cx="30" cy="30" r="6" fill="none" stroke="#1f2937" strokeWidth="3" /><path d="M11 30l6-9h9l4 9M26 21l-2-6h5" fill="none" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>}
      {index === 4 && <><path d="M5 20L20 7l15 13z" fill="#dc2626" /><path d="M9 19h22v16H9z" fill="#f3f4f6" /><path d="M17 25h7v10h-7z" fill="#92400e" /></>}
    </svg>
  );
}

/** The strip at the top of the page: the truck leaves the hub, then the rider takes the parcel home. Faster while searching. */
function Scene({ busy }) {
  return (
    <div aria-hidden="true" className={`relative mx-auto h-24 w-full max-w-md overflow-hidden ${busy ? "trk-busy" : ""}`}>
      <span className="absolute bottom-3 left-0"><Station index={1} /></span>
      <span className="absolute bottom-3 right-0"><Station index={4} /></span>
      <div className="trk-road absolute inset-x-0 bottom-2 h-[3px]" />
      <div className="trk-drive absolute bottom-1 left-0 w-full"><Truck width="88" height="56" /></div>
      <div className="trk-drive trk-second absolute bottom-1 left-0 w-full"><Bike width="76" height="48" /></div>
    </div>
  );
}

/** Where this order is: the truck drives from the shop as far as it has really got, and the rider takes over for the last part. */
function Progress({ order }) {
  if (order.status === "cancelled") return <p className="rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-700">This order was cancelled.</p>;
  const stage = stepOf(order);
  const parcel = order.parcel?.stage;
  if (parcel === "returning" || parcel === "returned") return <p className="rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-700">{parcel === "returned" ? "This parcel was returned to the shop." : "This parcel is on its way back to the shop."}</p>;
  const done = stage === 4;
  const place = step => `${10 + step * 20}%`;
  const byBike = stage >= 3;
  return (
    <div>
      <p className="text-center text-base font-extrabold">{parcel === "on_hold" ? "The courier has put your parcel on hold" : NOTES[stage]}</p>
      <div className="relative mt-2 pt-12">
        {stage > 0 && (
          <div aria-hidden="true" className={`trk-travel absolute top-0 -ml-9 ${byBike ? "trk-handover" : ""}`} style={{ "--from": place(0), "--to": place(Math.min(stage, 2)) }}>
            <Truck moving={stage === 2} width="72" height="44" />
          </div>
        )}
        {byBike && (
          <div aria-hidden="true" className="trk-travel trk-later absolute top-0 -ml-8" style={{ "--from": place(2), "--to": place(stage) }}>
            <Bike moving={!done} width="64" height="44" />
          </div>
        )}
        <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[68px] h-1 rounded-full bg-neutral-200">
          <div className={`trk-fill h-full rounded-full bg-red-600 ${byBike ? "trk-long" : ""}`} style={{ "--to": `${stage * 25}%` }} />
        </div>
        <ol className="relative grid grid-cols-5 text-center text-[11px] font-semibold leading-tight sm:text-xs">
          {STEPS.map((step, index) => (
            <li key={step} aria-current={index === stage ? "step" : undefined} className="flex flex-col items-center px-0.5">
              <span className={`trk-pop relative flex h-11 w-11 items-center justify-center rounded-full border-2 bg-white ${index <= stage ? "border-red-600" : "border-neutral-200 opacity-50 grayscale"}`} style={{ animationDelay: `${index * 0.15}s` }}>
                {index === stage && !done && <span aria-hidden="true" className="trk-ping absolute inset-0 rounded-full border-2 border-red-500" />}
                <Station index={index} />
              </span>
              <span className={`mt-2 ${index <= stage ? "text-neutral-900" : "text-neutral-400"}`}>{step}</span>
            </li>
          ))}
        </ol>
      </div>
      {done && <div aria-hidden="true" className="trk-confetti relative h-0">{Array.from({ length: 14 }, (_, index) => <i key={index} style={{ "--i": index }} />)}</div>}
    </div>
  );
}

/** The orders still on their way are shown in full (or the newest one); the rest wait behind a tap. */
function Orders({ orders }) {
  const open = orders.filter(isOpen);
  const shown = open.length ? open : orders.slice(0, 1);
  const older = orders.filter(order => !shown.includes(order));
  const [chosen, setChosen] = useState("");
  return (
    <div className="mt-5 space-y-4" role="status">
      <ul className="space-y-4">{shown.map(order => <OrderCard key={order.orderNumber} order={order} />)}</ul>
      {older.length > 0 && (
        <details className="rounded-3xl border border-neutral-200 bg-white">
          <summary className="cursor-pointer px-5 py-4 font-bold">Previous orders ({older.length})</summary>
          <ul className="space-y-3 border-t border-neutral-100 p-3">
            {older.map(order =>
              chosen === order.orderNumber ? (
                <OrderCard key={order.orderNumber} order={order} />
              ) : (
                <li key={order.orderNumber}>
                  <button type="button" onClick={() => setChosen(order.orderNumber)} className="flex w-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 px-4 py-3 text-left hover:border-neutral-900">
                    <span><span className="block font-bold">{order.orderNumber}</span><span className="text-sm text-neutral-500">{when(order.placedAt)} · {order.status === "cancelled" ? "Cancelled" : STEPS[stepOf(order)]}</span></span>
                    <span className="font-extrabold">{formatPrice(order.currency, order.total)}</span>
                  </button>
                </li>
              )
            )}
          </ul>
        </details>
      )}
    </div>
  );
}

function OrderCard({ order }) {
  return (
    <li className="trk-in overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-4 bg-neutral-900 px-5 py-4 text-white">
        <div>
          <p className="text-lg font-extrabold">{order.orderNumber}</p>
          <p className="text-sm text-neutral-300">Ordered {when(order.placedAt)}</p>
        </div>
        <p className="text-lg font-extrabold">{formatPrice(order.currency, order.total)}</p>
      </div>
      <div className="space-y-5 px-5 py-5">
        <Progress order={order} />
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

// The shop allows 10 lookups in 10 minutes, so this leaves room for the customer to search by hand too.
const REFRESH_EVERY = 90_000;

/** "Where is my order": one box that takes the order number or the phone number. What it shows keeps up with the order as it moves. */
export default function ShopTrack({ slug }) {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [orders, setOrders] = useState([]);
  const [query, setQuery] = useState("");
  const fetchedAt = useRef(0);
  const moving = orders.some(isOpen);

  const show = found => {
    fetchedAt.current = Date.now();
    setOrders(found);
  };

  // Ask again now and then while something is still on its way, and as soon as the customer comes back to the tab.
  useEffect(() => {
    if (!query || !moving) return undefined;
    let left = false;
    const refresh = () => {
      if (document.visibilityState !== "visible" || Date.now() - fetchedAt.current < 30_000) return;
      fetchedAt.current = Date.now();
      // A failed refresh keeps what is on screen; the next one tries again.
      findShopOrders(slug, query).then(found => !left && found.length && show(found)).catch(() => {});
    };
    const timer = window.setInterval(refresh, REFRESH_EVERY);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      left = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [slug, query, moving]);

  async function look(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setOrders([]);
    setQuery("");
    try {
      const [found] = await Promise.all([findShopOrders(slug, value.trim()), new Promise(resolve => setTimeout(resolve, 900))]);
      if (found.length) {
        show(found);
        setQuery(value.trim());
      } else setError("No order found. Check the order number or phone number.");
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="trk-in rounded-3xl border border-neutral-200 bg-gradient-to-b from-red-50 to-white px-5 py-8 text-center md:px-10 md:py-10">
        <Scene busy={busy} />
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl">Track your order</h1>
        <p className="mt-2 text-neutral-600">Enter your order number or the phone number you ordered with.</p>
        <form onSubmit={look} className="mt-6 flex flex-col gap-2 sm:flex-row">
          <input value={value} onChange={event => setValue(event.target.value)} required minLength={4} maxLength={40} placeholder="Order number or phone number" aria-label="Order number or phone number" className="min-w-0 flex-1 rounded-xl bg-white px-4 py-3.5 text-base ring-1 ring-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-900" />
          <button type="submit" disabled={busy} className="rounded-xl bg-neutral-900 px-8 py-3.5 font-bold text-white disabled:opacity-60">{busy ? "Finding…" : "Track"}</button>
        </form>
        {busy && <p role="status" className="trk-dots mt-4 text-sm font-semibold text-red-700">Finding your parcel</p>}
        {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
      </section>
      {orders.length > 0 && <Orders key={orders[0].orderNumber} orders={orders} />}
    </>
  );
}
