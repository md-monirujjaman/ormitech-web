"use client";

import { useId, useRef, useState } from "react";
import { apiUrl } from "@/data/site";
import { NEWSLETTER_CONSENT, subscribeToNewsletter } from "@/lib/newsletter.mjs";

// The footer's email box. It only says "subscribed" after the OrmiTech API has accepted the address.
export default function NewsletterForm() {
  const id = useId();
  const input = useRef(null);
  const [state, setState] = useState({ status: "idle", message: "" });
  const busy = state.status === "sending";

  async function onSubmit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    setState({ status: "sending", message: "" });
    try {
      await subscribeToNewsletter({ email: input.current.value, website: form.elements.website.value, apiUrl });
      input.current.value = "";
      setState({ status: "success", message: "You're subscribed. Product updates will come to this address." });
    } catch (error) {
      setState({ status: "error", message: error.message });
    }
  }

  const feedback = state.status === "success" ? "text-[#FDA4AF]" : state.status === "error" ? "text-[#FCA5A5]" : "text-[#8B8B95]";

  return (
    <div className="w-full max-w-[360px]">
      <form onSubmit={onSubmit} noValidate className="flex items-center gap-2 rounded-full border border-[#E11D48]/25 bg-gradient-to-br from-[#E11D48]/10 via-white/[.03] to-white/[.02] p-1.5 pl-4 shadow-[0_12px_32px_-12px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.06)] transition-[border-color,box-shadow] duration-200 focus-within:border-[#E11D48]/65 focus-within:shadow-[0_0_0_3px_rgba(225,29,72,.14),0_12px_32px_-12px_rgba(0,0,0,.7)]">
        <label htmlFor={id} className="sr-only">Email address</label>
        <input
          ref={input}
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={254}
          placeholder="Email address"
          aria-invalid={state.status === "error"}
          aria-describedby={`${id}-note`}
          disabled={busy}
          className="w-full min-w-0 bg-transparent text-[13.5px] text-white placeholder-[#A1A1AA] focus:outline-none disabled:opacity-60"
        />
        {/* Honeypot: hidden from people and screen readers; a bot that fills it is ignored by the API. */}
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" defaultValue="" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
        <button
          type="submit"
          disabled={busy}
          className="shrink-0 rounded-full bg-[#fff] px-5 py-2.5 text-[13px] font-semibold text-[#09090D] transition-colors duration-200 hover:bg-[#F43F5E] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F43F5E]/70 disabled:cursor-wait disabled:opacity-70"
        >
          {busy ? "Subscribing…" : "Subscribe"}
        </button>
      </form>
      <p id={`${id}-note`} role={state.status === "error" ? "alert" : "status"} aria-live="polite" className={`mt-3 pl-2 text-[12px] leading-relaxed ${feedback}`}>
        {state.message || NEWSLETTER_CONSENT}
      </p>
    </div>
  );
}
