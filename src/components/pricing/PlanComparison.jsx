"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Minus } from "lucide-react";
import ButtonLink from "@/components/common/ButtonLink";
import Reveal, { ease } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { defaultCurrency, formatMoney, getComparison, getPlanPrice, getPriceLabel } from "@/data/pricing";
import { usePricing } from "./PricingProvider";

function CellValue({ value, align = "center" }) {
  const position = align === "center" ? "mx-auto" : "";
  if (value === true) {
    return (
      <>
        <Check aria-hidden className={`h-[18px] w-[18px] text-brand ${position}`} strokeWidth={2.75} />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus aria-hidden className={`h-4 w-4 text-slate-300 ${position}`} />
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return <span className="text-[13.5px] font-medium text-navy">{value}</span>;
}

// The row under the pointer gets a box around it. The box is drawn with inset shadows on the cells, so nothing moves.
const rowClass = [
  "border-t border-slate-100",
  "[&>*]:transition-shadow [&>*]:duration-200",
  "[&:hover>*]:bg-brand/[.06]",
  "[&:hover>*]:shadow-[inset_0_1px_0_#F20D45,inset_0_-1px_0_#F20D45]",
  "[&:hover>*:first-child]:shadow-[inset_0_1px_0_#F20D45,inset_0_-1px_0_#F20D45,inset_1px_0_0_#F20D45]",
  "[&:hover>*:last-child]:shadow-[inset_0_1px_0_#F20D45,inset_0_-1px_0_#F20D45,inset_-1px_0_0_#F20D45]"
].join(" ");

// The plan names and prices stay under the site's top bar while the rows scroll. The strip drawn above the stuck cells hides the
// rows passing behind that bar; until the cells are stuck it lies outside the table and is clipped away.
const headCell = "sticky top-24 z-10 bg-white align-bottom shadow-[0_1px_0_rgba(255,255,255,.12),0_16px_24px_-18px_rgba(0,0,0,.9)] before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-24 before:bg-[#05060A]";

// A plan's offer in the table header: the price without it, struck through, and how much is off.
function HeadOffer({ plan }) {
  const { billing } = usePricing();
  const price = getPlanPrice(plan, "monthly", billing);
  if (price?.original == null) return null;
  return (
    <span className="mt-0.5 flex flex-wrap items-center justify-center gap-x-1.5 whitespace-nowrap text-[11px] font-normal">
      <s className="text-slate-500">{formatMoney(price.original, defaultCurrency(billing), billing)}</s>
      <span className="font-bold text-brand">{plan.discount.percent}% off</span>
    </span>
  );
}

function DesktopTable({ openCategories, onToggle }) {
  const { billing, plans } = usePricing();
  const comparison = useMemo(() => getComparison(plans), [plans]);
  return (
    <div className="mt-12 hidden overflow-clip rounded-2xl border border-slate-200/80 bg-white shadow-[0_24px_48px_-36px_rgba(13,27,61,.35)] md:block">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Features included in each OrmiTech plan</caption>
        <colgroup>
          <col className="w-[32%]" />
          {plans.map(plan => (
            <col key={plan.id} className={plan.popular ? "bg-brand/[.03]" : ""} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className={`${headCell} px-3 py-4 text-sm font-semibold text-slate-500 lg:px-5`}>
              Features
            </th>
            {plans.map(plan => (
              <th key={plan.id} scope="col" className={`${headCell} px-1.5 py-4 text-center lg:px-3 ${plan.popular ? "!shadow-[inset_0_3px_0_#F20D45,0_1px_0_rgba(255,255,255,.12),0_16px_24px_-18px_rgba(0,0,0,.9)]" : ""}`}>
                {plan.popular && <span className="mb-2 inline-block rounded-full bg-brand px-2 py-0.5 text-[9px] font-bold uppercase tracking-[.06em] text-white lg:text-[10px] lg:tracking-[.12em]">Most popular</span>}
                <span className="block text-base font-semibold text-navy">{plan.name}</span>
                <span className="block text-[13px] font-normal text-slate-500">{getPriceLabel(plan, "monthly", billing)}</span>
                <HeadOffer plan={plan} />
                <Link
                  href={plan.cta.href}
                  className="mt-2.5 inline-block rounded text-[13px] font-semibold text-brandInk underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                  {plan.cta.label}
                  <span className="sr-only"> with the {plan.name} plan</span>
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        {comparison.map(category => {
          const open = openCategories.has(category.id);
          return (
            <tbody key={category.id}>
              <tr>
                <th scope="colgroup" colSpan={plans.length + 1} className="border-t border-slate-200/80 bg-slate-50/80 p-0">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => onToggle(category.id)}
                    className="group flex w-full items-center justify-between px-5 py-3 text-left text-[12px] font-bold uppercase tracking-[.12em] text-navy transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/40"
                  >
                    {category.label}
                    <ChevronDown aria-hidden className={`h-4 w-4 text-slate-500 transition-transform duration-300 group-hover:text-navy ${open ? "rotate-180" : ""}`} />
                  </button>
                </th>
              </tr>
              {open &&
                category.rows.map((row, index) => (
                  <motion.tr
                    key={row.label}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: index * 0.03 }}
                    className={rowClass}
                  >
                    <th scope="row" className="px-5 py-3 text-sm font-medium text-slate-700">
                      {row.label}
                      {row.hint && <span className="block text-xs font-normal text-slate-500">{row.hint}</span>}
                    </th>
                    {plans.map(plan => (
                      <td key={plan.id} className="px-3 py-3 text-center">
                        <CellValue value={row.values[plan.id]} />
                      </td>
                    ))}
                  </motion.tr>
                ))}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

// On phones: pick one plan, then browse its features by category.
function MobileComparison() {
  const { billing, plans } = usePricing();
  const comparison = useMemo(() => getComparison(plans), [plans]);
  const baseId = useId();
  const [selectedId, setSelectedId] = useState(plans.find(plan => plan.popular)?.id ?? plans[0].id);
  const [openCategory, setOpenCategory] = useState(comparison[0].id);
  const selected = plans.find(plan => plan.id === selectedId);

  return (
    <div className="mt-10 md:hidden">
      <fieldset>
        <legend className="text-sm font-semibold text-navy">Choose a plan</legend>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {plans.map(plan => (
            <label key={plan.id} className="cursor-pointer">
              <input type="radio" name={`${baseId}-plan`} value={plan.id} checked={plan.id === selectedId} onChange={() => setSelectedId(plan.id)} className="peer sr-only" />
              <span className="flex h-full flex-col rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left transition-colors duration-200 peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40">
                <span className="text-sm font-semibold">{plan.name}</span>
                <span className="text-[12px] opacity-75">{getPriceLabel(plan, "monthly", billing)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-4 text-sm text-slate-600">{selected.tagline}</p>
      {/* Stays on screen while the chosen plan's features scroll past. */}
      <div className="sticky top-24 z-10 mt-3 rounded-2xl border border-brand/30 bg-white p-3 shadow-[0_18px_30px_-20px_rgba(0,0,0,.9)]">
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-sm font-semibold text-navy">{selected.name}</span>
          <span className="text-[13px] text-slate-500">{getPriceLabel(selected, "monthly", billing)}</span>
        </p>
        <ButtonLink href={selected.cta.href} variant={selected.popular ? "primary" : "secondary"} arrow className="mt-2 w-full">
          {selected.cta.label}
        </ButtonLink>
      </div>

      <ul className="mt-4 space-y-2">
        {comparison.map(category => {
          const open = openCategory === category.id;
          const panelId = `${baseId}-${category.id}`;
          return (
            <li key={category.id} className="overflow-hidden rounded-xl border border-slate-200/80 bg-white">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenCategory(open ? null : category.id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/40"
                >
                  {category.label}
                  <ChevronDown aria-hidden className={`h-4 w-4 text-slate-500 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div key="panel" id={panelId} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }}>
                    <dl className="divide-y divide-slate-100 border-t border-slate-100 px-4">
                      {category.rows.map(row => (
                        <div key={row.label} className="flex items-center justify-between gap-4 py-2.5">
                          <dt className="text-[13.5px] text-slate-700">{row.label}</dt>
                          <dd className="shrink-0 text-right">
                            <CellValue value={row.values[selected.id]} align="end" />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function PlanComparison() {
  const { plans } = usePricing();
  const [openCategories, setOpenCategories] = useState(() => new Set(getComparison(plans).map(category => category.id)));

  function toggle(id) {
    setOpenCategories(current => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section id="compare" aria-labelledby="compare-title" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading id="compare-title" align="center" eyebrow="Compare plans" title="Compare every plan." description="See exactly what each plan includes, from channels and AI to automation, team features and support." />
        </Reveal>
        <Reveal delay={0.05}>
          <DesktopTable openCategories={openCategories} onToggle={toggle} />
        </Reveal>
        <MobileComparison />
      </div>
    </section>
  );
}
