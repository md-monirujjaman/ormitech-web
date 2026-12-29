"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useState } from "react";
import { lineKey, removeLine, setQuantity } from "@/lib/cartItems.mjs";
import { placeCartOrder, quoteCart, shopPath } from "@/lib/shop";
import { formatPrice } from "@/lib/storefront";
import { useCart } from "@/lib/useCart";
import PaymentModal from "./PaymentModal";
import PaymentSection from "./PaymentSection";

const label = "text-[11px] font-semibold uppercase tracking-wider text-neutral-500";
const input = "mt-1.5 w-full rounded-xl bg-neutral-100 px-3.5 py-3 text-base text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900";

export default function CartPage({ slug, chat }) {
  const [items, change] = useCart(slug);
  const [quote, setQuote] = useState(null);
  const [quoteError, setQuoteError] = useState("");
  const [area, setArea] = useState("");
  const [code, setCode] = useState("");
  const [coupon, setCoupon] = useState("");
  const [method, setMethod] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [transactionId, setTransactionId] = useState("");
  const [senderNumber, setSenderNumber] = useState("");
  const [paying, setPaying] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);
  const set = key => event => setForm(current => ({ ...current, [key]: event.target.value }));

  const wanted = items.map(item => ({ code: item.code, quantity: item.quantity, ...(item.option ? { option: item.option } : {}) }));
  const asked = JSON.stringify([wanted, area, coupon]);

  // The API works out every amount; it is asked again when the cart, the place or the coupon changes, after a short pause for quick taps.
  useEffect(() => {
    if (wanted.length === 0) return undefined;
    let current = true;
    const timer = window.setTimeout(() => {
      quoteCart(slug, { items: wanted, ...(area ? { area } : {}), ...(coupon ? { couponCode: coupon } : {}), ...(chat ? { chat } : {}) })
        .then(data => {
          if (!current) return;
          setQuote({ ...data, asked });
          setQuoteError("");
          setMethod(previous => (data.methods?.some(item => item.method === previous) ? previous : data.methods?.find(item => item.method === "cod")?.method ?? (data.methods?.length === 1 ? data.methods[0].method : "")));
        })
        .catch(failure => {
          if (!current) return;
          // A coupon that stops working is dropped, so the rest of the cart still prices.
          if (coupon) setCoupon("");
          setQuote(null);
          setQuoteError(failure.message);
        });
    }, 300);
    return () => {
      current = false;
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, asked]);

  if (done) {
    return (
      <main className="mx-auto max-w-xl px-5 pt-10">
        <div role="status" className="rounded-2xl bg-emerald-50 p-6 text-emerald-950">
          <p className="text-xl font-extrabold">Your order is received</p>
          <p className="mt-2">Order {done.orderNumber} · Total {formatPrice(done.currency, done.total)}</p>
          {done.billSentToChat && <p className="mt-1 text-sm">We also sent the bill to your chat.</p>}
          {done.chatUrl && <p className="mt-2 text-sm">Taking you back to your chat… <a href={done.chatUrl} className="font-bold underline">Open chat now</a></p>}
          <p className="mt-3 text-sm"><Link href={shopPath(slug, "track")} className="font-bold underline">Track this order</Link></p>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-xl px-5 pt-16 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">Your cart is empty</h1>
        <Link href={shopPath(slug, "products")} className="mt-5 inline-block rounded-2xl bg-neutral-900 px-8 py-3.5 font-bold text-white">See products</Link>
      </main>
    );
  }

  const fresh = quote?.asked === asked;
  const chosen = quote?.methods?.find(item => item.method === method) ?? null;
  const prepay = chosen !== null && chosen.method !== "cod";
  const needsArea = quote && quote.areas.length > 1 && !quote.area;
  const noWayToPay = quote?.methods && quote.methods.length === 0 && !quote.fullPayment;
  const priceOf = item => quote?.lines.find(line => line.code.toLowerCase() === item.code.toLowerCase() && (!item.option || line.name.endsWith(`(${item.option})`)))?.unitPrice ?? item.price;

  async function placeOrder() {
    if (sending) return;
    setSending(true);
    setError("");
    try {
      const result = await placeCartOrder(slug, {
        items: wanted,
        name: form.name,
        phone: form.phone,
        address: form.address,
        ...(form.note.trim() ? { note: form.note } : {}),
        ...(quote.area ? { area: quote.area } : {}),
        ...(coupon ? { couponCode: coupon } : {}),
        ...(chat ? { chat } : {}),
        ...(chosen ? { paymentMethod: chosen.method } : {}),
        ...(prepay ? { transactionId: transactionId.trim(), ...(senderNumber.trim() ? { senderNumber: senderNumber.trim() } : {}) } : {})
      });
      setDone(result);
      setPaying(false);
      change(() => []);
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (result.chatUrl) window.setTimeout(() => window.location.assign(result.chatUrl), 3000);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setSending(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    if (sending || !fresh || noWayToPay) return;
    if (needsArea) return setError("Choose where we should deliver.");
    if (quote.methods?.length > 0 && !chosen) return setError("Choose how you will pay.");
    setError("");
    if (prepay) return setPaying(true);
    return placeOrder();
  }

  return (
    <main className="mx-auto max-w-6xl px-5 pt-5 md:px-6 md:pt-8">
      <h1 className="text-2xl font-extrabold tracking-tight">Your cart</h1>
      <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <ul className="h-fit divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
          {items.map(item => {
            const key = lineKey(item);
            return (
              <li key={key} className="flex gap-3 p-3">
                {item.image ? <img src={item.image} alt="" className="h-20 w-20 shrink-0 rounded-xl bg-neutral-50 object-contain" /> : <span className="h-20 w-20 shrink-0 rounded-xl bg-neutral-100" />}
                <div className="min-w-0 flex-1">
                  <Link href={shopPath(slug, "product", item.code)} prefetch={false} className="line-clamp-2 font-semibold">{item.name}</Link>
                  {item.option && <p className="text-sm text-neutral-500">{item.option}</p>}
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      <button type="button" aria-label={`One less ${item.name}`} disabled={item.quantity <= 1} onClick={() => change(list => setQuantity(list, key, item.quantity - 1))} className="h-9 w-9 rounded-lg bg-neutral-100 text-lg disabled:opacity-40">−</button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <button type="button" aria-label={`One more ${item.name}`} onClick={() => change(list => setQuantity(list, key, item.quantity + 1))} className="h-9 w-9 rounded-lg bg-neutral-100 text-lg">+</button>
                      <button type="button" onClick={() => change(list => removeLine(list, key))} className="ml-2 text-sm font-semibold text-red-700 underline">Remove</button>
                    </div>
                    <span className="font-extrabold">{formatPrice(quote?.currency ?? item.currency, priceOf(item) * item.quantity)}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <form onSubmit={submit} className="h-fit rounded-2xl border border-neutral-200 p-4">
          <label className={`${label} block`}>Name
            <input className={input} value={form.name} onChange={set("name")} required minLength={2} maxLength={120} autoComplete="name" />
          </label>
          <label className={`${label} mt-3 block`}>Phone
            <input className={input} value={form.phone} onChange={set("phone")} required inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" />
          </label>
          <label className={`${label} mt-3 block`}>Address
            <textarea className={input} value={form.address} onChange={set("address")} required minLength={4} maxLength={400} rows={2} autoComplete="street-address" />
          </label>
          {quote?.areas.length > 1 && (
            <fieldset className="mt-3">
              <legend className={label}>Delivery to</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {quote.areas.map(item => (
                  <button key={item.name} type="button" aria-pressed={quote.area === item.name} onClick={() => setArea(item.name)} className={`rounded-full px-4 py-2 text-sm font-semibold ${quote.area === item.name ? "bg-neutral-900 text-white" : "border border-neutral-300"}`}>
                    {item.name}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          <div className="mt-3 flex items-end gap-2">
            <label className={`${label} block flex-1`}>Coupon (optional)
              <input className={input} value={code} onChange={event => { setCode(event.target.value); setCoupon(""); }} maxLength={40} />
            </label>
            <button type="button" onClick={() => setCoupon(code.trim())} disabled={!code.trim()} className="h-12 rounded-xl border border-neutral-900 px-4 font-bold disabled:opacity-40">Apply</button>
          </div>
          {quote?.methods?.length > 0 && <PaymentSection currency={quote.currency} methods={quote.methods} value={method} onChange={value => { setMethod(value); setError(""); }} />}
          {noWayToPay && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">No way to pay is available for this place right now. Please contact the shop.</p>}
          <label className={`${label} mt-3 block`}>Note (optional)
            <input className={input} value={form.note} onChange={set("note")} maxLength={300} />
          </label>
          {quote && (
            <dl className="mt-5 space-y-1.5 border-t border-dashed border-neutral-300 pt-4 text-[15px] text-neutral-600">
              <div className="flex justify-between"><dt>Products</dt><dd>{formatPrice(quote.currency, quote.subtotal)}</dd></div>
              {quote.area && <div className="flex justify-between"><dt>Delivery</dt><dd>{quote.deliveryFee === 0 ? "Free" : formatPrice(quote.currency, quote.deliveryFee)}</dd></div>}
              {quote.discount > 0 && <div className="flex justify-between text-emerald-700"><dt>Coupon</dt><dd>−{formatPrice(quote.currency, quote.discount)}</dd></div>}
              <div className="flex justify-between text-lg font-extrabold text-neutral-900"><dt>Total</dt><dd>{formatPrice(quote.currency, quote.total)}</dd></div>
            </dl>
          )}
          {(error || quoteError) && !paying && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error || quoteError}</p>}
          <button type="submit" disabled={sending || !fresh || Boolean(noWayToPay)} className="mt-4 w-full rounded-2xl bg-neutral-900 py-4 font-bold text-white disabled:opacity-60">
            {sending ? "Sending…" : "Place order"}
          </button>
        </form>
      </div>

      {paying && chosen && (
        <PaymentModal currency={quote.currency} method={chosen} transactionId={transactionId} senderNumber={senderNumber} onTransactionId={setTransactionId} onSenderNumber={setSenderNumber} onBack={() => { setPaying(false); setError(""); }} onConfirm={placeOrder} sending={sending} error={error} />
      )}
    </main>
  );
}
