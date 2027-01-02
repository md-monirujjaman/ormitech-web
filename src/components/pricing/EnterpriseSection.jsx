"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import ButtonLink from "@/components/common/ButtonLink";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { enterprise } from "@/data/pricing";
import { usePricing } from "./PricingProvider";

export default function EnterpriseSection() {
  const { enterprisePlan } = usePricing();
  // The question stays white and the answer to it takes the brand colour.
  const [question, answer] = enterprise.title.split(/(?<=\?)\s+/);
  return (
    <section id="enterprise" aria-labelledby="enterprise-title" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[.09] bg-[#07080C] px-6 py-12 text-white shadow-[0_50px_100px_-60px_rgba(242,13,69,.8)] sm:px-10 lg:px-14 lg:py-16">
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,.13)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top_left,#000,transparent_65%)]" />
            <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full [background:radial-gradient(closest-side,rgba(242,13,69,.28),transparent)]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-40 h-[30rem] w-[30rem] rounded-full [background:radial-gradient(closest-side,rgba(242,13,69,.18),transparent)]" />

            <div className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-16">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-brand/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[.16em] text-[#FF8FA8]">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {enterprise.eyebrow}
                </span>
                <h2 id="enterprise-title" className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-[-0.035em] [text-wrap:balance] sm:text-4xl lg:text-[44px]">
                  {question} <span className="bg-gradient-to-r from-[#ffd9e1] via-[#FF6B8E] to-brand bg-clip-text text-transparent">{answer}</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-white/65">{enterprise.description}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {enterprise.scope.map(item => (
                    <li key={item} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] py-1.5 pl-1.5 pr-3.5 text-[13px] font-medium text-white/85 transition-colors duration-300 hover:border-brand/50">
                      <span aria-hidden className="grid h-5 w-5 place-items-center rounded-full bg-brand/20"><Check className="h-3 w-3 text-brand2" strokeWidth={3.5} /></span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={enterprisePlan.cta.href} arrow>
                    {enterprisePlan.cta.label}
                  </ButtonLink>
                  <Link href="#compare" className="inline-flex items-center justify-center rounded-[10px] border border-white/15 px-6 py-3 text-sm font-semibold text-white/85 transition-colors hover:border-brand/60 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30">
                    Compare plans
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="text-[13px] font-semibold uppercase tracking-[.14em] text-white/45">How Enterprise pricing works</h3>
                {/* Three steps on one thread, each in its own card. */}
                <Stagger as="ol" stagger={0.12} className="relative mt-6 space-y-3 before:absolute before:bottom-10 before:left-[37px] before:top-10 before:w-px before:bg-gradient-to-b before:from-brand before:to-brand/10">
                  {enterprise.steps.map((step, index) => (
                    <StaggerItem as="li" key={step.title} className="relative flex gap-4 rounded-2xl border border-white/[.08] bg-white/[.03] p-5 transition-colors duration-300 hover:border-brand/40 hover:bg-white/[.05]">
                      <span aria-hidden className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand bg-[#14070C] text-[13px] font-bold text-[#FF8FA8] shadow-[0_0_20px_-2px_rgba(242,13,69,.55)]">
                        {index + 1}
                      </span>
                      <span>
                        <span className="block font-semibold">{step.title}</span>
                        <span className="mt-1 block text-sm leading-6 text-white/60">{step.text}</span>
                      </span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
