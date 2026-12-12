"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NavIcon from "@/components/common/NavIcon";

const isExternal = href => href.startsWith("http");
const BRAND = "#F20D45";

// A longer sentence for the preview pane, keyed by the entry's icon name.
const DETAIL = {
  overview: "See the whole OrmiTech IT platform in one place: one inbox, an AI that answers, and tools for your team.",
  ai: "The AI replies to customers in Bangla or English, any hour, from your own products and rules.",
  inbox: "Facebook, Instagram, WhatsApp and website chat arrive in one shared inbox, so nothing is missed.",
  orders: "Every conversation can become a saved lead or a ready order that your team can follow to the end.",
  chatbot: "Handles the routine questions (price, stock, delivery) so your team only meets the ones that need a person.",
  handover: "When a customer needs a person, the chat moves to your team with the full history attached.",
  automation: "Route chats, add tags and send follow-ups automatically, using simple rules you set once.",
  team: "Assign chats, leave private notes and see who is working on what, all inside the conversation.",
  analytics: "See response time, busy hours and how many leads turned into orders, without a spreadsheet.",
  blog: "Guides, tips and product news on selling and supporting customers through chat.",
  docs: "Step-by-step help for connecting your channels and setting up the AI and your team.",
  faq: "Short answers to the questions people ask most before they get started."
};

/* ---------- small pictures, one per entry, drawn as SVG ---------- */

function Art({ kind, dark }) {
  const c = dark ? { bg: "#0F1016", card: "#1A1C26", line: "#2D3040", bar: "#3A3E52" } : { bg: "#FFF1F4", card: "#FFFFFF", line: "#EDE3E6", bar: "#CBD5E1" };
  const Card = ({ x, y, w, h, r = 10, ...rest }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={c.card} stroke={c.line} {...rest} />;
  const Bar = ({ x, y, w, red }) => <rect x={x} y={y} width={w} height="6" rx="3" fill={red ? BRAND : c.bar} opacity={red ? 0.9 : 1} />;
  const Dot = ({ x, y, r = 8, fill = BRAND }) => <circle cx={x} cy={y} r={r} fill={fill} />;
  const Bub = ({ x, y, w, red }) => <rect x={x} y={y} width={w} height="24" rx="12" fill={red ? BRAND : c.card} stroke={red ? "none" : c.line} />;

  const scenes = {
    overview: (
      <>
        {[[34, 22], [150, 22], [34, 84], [150, 84]].map(([x, y], i) => (
          <g key={i}><Card x={x} y={y} w="96" h="52" /><Dot x={x + 18} y={y + 18} r="7" fill={i === 0 ? BRAND : c.bar} /><Bar x={x + 32} y={y + 14} w="46" /><Bar x={x + 14} y={y + 34} w="64" /></g>
        ))}
        <circle cx="140" cy="76" r="15" fill={BRAND} /><path d="M133 76h14m-6-6 6 6-6 6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    ai: (
      <>
        <Bub x="28" y="28" w="104" /><Bar x="42" y="37" w="60" />
        <Bub x="104" y="70" w="148" red /><rect x="120" y="79" width="86" height="6" rx="3" fill="#fff" opacity=".9" /><rect x="120" y="89" width="56" height="5" rx="2.5" fill="#fff" opacity=".6" />
        <path d="M246 42l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={BRAND} />
        <Card x="28" y="112" w="64" h="24" r="12" /><circle cx="44" cy="124" r="5" fill="none" stroke={BRAND} strokeWidth="2" /><path d="M44 121v3l2 2" stroke={BRAND} strokeWidth="1.6" fill="none" /><Bar x="56" y="121" w="26" />
      </>
    ),
    inbox: (
      <>
        {[["#1877F2", 30], ["#E4405F", 75], ["#25D366", 120]].map(([col, y], i) => (
          <g key={i}><circle cx="40" cy={y} r="14" fill={col} /><path d={`M54 ${y}C86 ${y} 90 ${75} 112 ${75}`} stroke={BRAND} strokeWidth="2" fill="none" opacity=".7" /></g>
        ))}
        <Card x="112" y="26" w="140" h="98" />
        {[40, 68, 96].map((y, i) => (<g key={y}><rect x="122" y={y} width="120" height="22" rx="7" fill={i === 0 ? (dark ? "#2A1219" : "#FFE6EC") : "transparent"} /><Dot x="134" y={y + 11} r="6" fill={[ "#1877F2", "#E4405F", "#25D366"][i]} /><Bar x="148" y={y + 5} w="52" /><Bar x="148" y={y + 14} w="76" /></g>))}
      </>
    ),
    orders: (
      <>
        {[22, 104, 186].map((x, i) => (
          <g key={x}><Card x={x} y="20" w="74" h="110" r="9" /><Bar x={x + 10} y="30" w="34" red={i === 2} />
            {Array.from({ length: 3 - i }).map((_, j) => (<g key={j}><rect x={x + 8} y={46 + j * 28} width="58" height="22" rx="6" fill={i === 2 && j === 0 ? BRAND : c.bg} stroke={c.line} /><rect x={x + 14} y={53 + j * 28} width="30" height="5" rx="2.5" fill={i === 2 && j === 0 ? "#fff" : c.bar} /></g>))}
          </g>
        ))}
        <circle cx="244" cy="30" r="9" fill={BRAND} /><path d="M240 30l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    chatbot: (
      <>
        <line x1="86" y1="22" x2="86" y2="36" stroke={BRAND} strokeWidth="3" strokeLinecap="round" /><Dot x="86" y="20" r="5" />
        <rect x="50" y="36" width="72" height="62" rx="18" fill={c.card} stroke={c.line} />
        <circle cx="72" cy="64" r="7" fill={BRAND} /><circle cx="100" cy="64" r="7" fill={BRAND} /><path d="M76 82c6 5 14 5 20 0" stroke={BRAND} strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="38" y="56" width="8" height="20" rx="4" fill={c.bar} /><rect x="126" y="56" width="8" height="20" rx="4" fill={c.bar} />
        <Bub x="146" y="40" w="104" red /><rect x="160" y="49" width="64" height="6" rx="3" fill="#fff" opacity=".9" />
        <Bub x="146" y="74" w="84" /><Bar x="160" y="83" w="50" />
      </>
    ),
    handover: (
      <>
        <rect x="26" y="40" width="64" height="64" rx="18" fill={c.card} stroke={c.line} /><rect x="42" y="58" width="32" height="20" rx="8" fill={BRAND} opacity=".15" /><circle cx="52" cy="68" r="3.5" fill={BRAND} /><circle cx="64" cy="68" r="3.5" fill={BRAND} /><Bar x="42" y="88" w="32" />
        <path d="M104 72h72m-10-10 10 10-10 10" stroke={BRAND} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="222" cy="56" r="18" fill={BRAND} /><path d="M190 108c0-18 14-28 32-28s32 10 32 28z" fill={BRAND} opacity=".85" />
        <Card x="180" y="14" w="84" h="20" r="10" /><Bar x="190" y="21" w="48" />
      </>
    ),
    automation: (
      <>
        <path d="M60 76C100 76 100 36 124 36M60 76C100 76 100 116 124 116M156 36C200 36 200 76 224 76M156 116C200 116 200 76 224 76" stroke={BRAND} strokeWidth="2" fill="none" opacity=".6" strokeDasharray="4 4" />
        <Card x="20" y="58" w="44" h="36" r="11" /><Dot x="42" y="76" r="8" />
        <Card x="124" y="18" w="64" h="36" r="11" /><Bar x="134" y="30" w="44" /><Bar x="134" y="40" w="28" red />
        <Card x="124" y="98" w="64" h="36" r="11" /><Bar x="134" y="110" w="44" /><Bar x="134" y="120" w="28" red />
        <rect x="224" y="58" width="44" height="36" rx="11" fill={BRAND} /><path d="M248 63l-9 14h7l-3 11 11-15h-7z" fill="#fff" />
      </>
    ),
    team: (
      <>
        {[["#F20D45", 60], ["#6366F1", 88], ["#10B981", 116]].map(([col, x], i) => (<g key={i}><circle cx={x} cy="40" r="17" fill={col} stroke={c.bg} strokeWidth="4" /><circle cx={x} cy="35" r="5" fill="#fff" opacity=".9" /><path d={`M${x - 9} 50c1-6 5-8 9-8s8 2 9 8`} fill="#fff" opacity=".9" /></g>))}
        <Card x="150" y="22" w="104" h="26" r="13" /><Dot x="166" y="35" r="6" /><Bar x="180" y="32" w="56" />
        <Card x="30" y="76" w="224" h="58" /><Bar x="46" y="90" w="110" /><Bar x="46" y="104" w="150" />
        <rect x="46" y="116" width="62" height="12" rx="6" fill="#FFF3C4" /><rect x="52" y="120" width="40" height="4" rx="2" fill="#B45309" opacity=".6" />
        <rect x="190" y="112" width="52" height="16" rx="8" fill={BRAND} /><rect x="200" y="118" width="32" height="4" rx="2" fill="#fff" />
      </>
    ),
    analytics: (
      <>
        <Card x="24" y="18" w="232" h="118" />
        {[[44, 40], [78, 62], [112, 50], [146, 76], [180, 64], [214, 90]].map(([x, h], i) => (<rect key={i} x={x} y={122 - h} width="20" height={h} rx="5" fill={i === 5 ? BRAND : c.bar} opacity={i === 5 ? 1 : 0.85} />))}
        <path d="M54 88L88 70 122 78 156 52 190 60 224 34" stroke={BRAND} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /><Dot x="224" y="34" r="5" />
      </>
    ),
    blog: (
      <>
        <Card x="26" y="18" w="150" h="118" /><rect x="38" y="30" width="126" height="44" rx="8" fill={BRAND} opacity=".18" /><path d="M52 66l20-20 16 14 16-10 32 16z" fill={BRAND} opacity=".55" /><Bar x="38" y="86" w="100" /><Bar x="38" y="99" w="126" /><Bar x="38" y="112" w="70" />
        <Card x="188" y="30" w="68" h="46" r="9" /><Bar x="198" y="42" w="38" red /><Bar x="198" y="56" w="46" />
        <Card x="188" y="84" w="68" h="46" r="9" /><Bar x="198" y="96" w="38" /><Bar x="198" y="110" w="46" />
      </>
    ),
    docs: (
      <>
        <Card x="24" y="18" w="70" h="118" /><Bar x="34" y="32" w="40" red />{[48, 62, 76, 90].map(y => <Bar key={y} x="34" y={y} w={46} />)}
        <Card x="104" y="18" w="152" h="118" /><Bar x="118" y="32" w="70" />
        <rect x="116" y="50" width="128" height="52" rx="8" fill={dark ? "#0A0B10" : "#12141C"} /><rect x="126" y="60" width="50" height="5" rx="2.5" fill={BRAND} /><rect x="126" y="72" width="86" height="5" rx="2.5" fill="#64748B" /><rect x="136" y="84" width="60" height="5" rx="2.5" fill="#64748B" />
        <Bar x="118" y="114" w="110" />
      </>
    ),
    faq: (
      <>
        <circle cx="52" cy="46" r="18" fill={BRAND} /><text x="52" y="54" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff" fontFamily="sans-serif">?</text>
        <Bub x="80" y="34" w="150" /><Bar x="96" y="43" w="100" />
        <Bub x="64" y="80" w="180" red /><rect x="80" y="89" width="120" height="6" rx="3" fill="#fff" opacity=".9" /><rect x="80" y="99" width="80" height="5" rx="2.5" fill="#fff" opacity=".6" />
        <Card x="30" y="118" w="112" h="20" r="10" /><Bar x="42" y="125" w="60" />
      </>
    )
  };

  return (
    <svg viewBox="0 0 280 150" role="img" aria-hidden className="h-full w-full">
      <rect width="280" height="150" fill={c.bg} />
      <circle cx="250" cy="10" r="70" fill={BRAND} opacity={dark ? 0.12 : 0.08} />
      {scenes[kind] ?? scenes.overview}
    </svg>
  );
}

// The same fixed-size panel for every menu: the list on the left, a picture and a short explanation of the hovered entry on the right.
export default function NavDropdown({ items, dark }) {
  const [index, setIndex] = useState(0);
  const current = items[index] ?? items[0];
  const [label, href, icon, text] = current;
  const Tag = isExternal(href) ? "a" : Link;
  const ink = dark ? "text-white" : "text-[#0B0D12]";
  const soft = dark ? "text-white/55" : "text-slate-500";

  return (
    <div
      onMouseLeave={() => setIndex(0)}
      className="invisible fixed left-1/2 top-[calc(100%-10px)] z-50 w-[min(840px,calc(100vw-32px))] -translate-x-1/2 translate-y-1 pt-5 opacity-0 transition-[opacity,transform,visibility] duration-200 ease-out group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
    >
      <div className={`grid h-[372px] grid-cols-[320px_minmax(0,1fr)] overflow-hidden rounded-2xl border shadow-[0_30px_70px_-24px_rgba(0,0,0,.55)] backdrop-blur-xl ${dark ? "border-white/10 bg-[#0A0B10]" : "border-slate-200/80 bg-white"}`}>
        <ul className={`flex flex-col gap-1 border-r p-3 ${dark ? "border-white/10" : "border-slate-100"}`}>
          {items.map(([itemLabel, itemHref, itemIcon, itemText], i) => {
            const ItemTag = isExternal(itemHref) ? "a" : Link;
            const on = i === index;
            return (
              <li key={itemLabel}>
                <ItemTag
                  href={itemHref}
                  onMouseEnter={() => setIndex(i)}
                  onFocus={() => setIndex(i)}
                  className={`flex items-center gap-3 rounded-xl p-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${on ? (dark ? "bg-white/[.07]" : "bg-[#FFF3F6]") : ""}`}
                >
                  <NavIcon name={itemIcon} size={40} className={on ? "ring-brand/40" : ""} />
                  <span className="min-w-0 leading-tight">
                    <span className={`block text-[13.5px] font-semibold ${on ? (dark ? "text-brand2" : "text-brandInk") : ink}`}>{itemLabel}</span>
                    <span className={`mt-0.5 block truncate text-[12px] ${soft}`}>{itemText}</span>
                  </span>
                </ItemTag>
              </li>
            );
          })}
        </ul>

        <div className="flex min-w-0 flex-col p-4">
          <div className={`h-[170px] overflow-hidden rounded-xl border ${dark ? "border-white/10" : "border-slate-200/80"}`}>
            <Art key={icon} kind={icon} dark={dark} />
          </div>
          <h3 className={`mt-4 text-[17px] font-bold tracking-[-0.01em] ${ink}`}>{label}</h3>
          <p className={`mt-1.5 text-[13.5px] leading-6 ${soft}`}>{DETAIL[icon] ?? text}</p>
          <Tag href={href} className={`group/more mt-auto inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${dark ? "text-brand2" : "text-brandInk"}`}>
            Learn more
            <ArrowRight size={14} aria-hidden className="transition-transform duration-200 group-hover/more:translate-x-1" />
          </Tag>
        </div>
      </div>
    </div>
  );
}
