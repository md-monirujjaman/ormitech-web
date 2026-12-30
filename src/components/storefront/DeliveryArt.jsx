/* The truck, motorbike and parcel drawn for the track page. Moved by the trk-* styles in styles/globals.css. */

export const Wheel = ({ cx, cy, r = 9, moving }) => (
  <g className={moving ? "trk-wheel" : ""}>
    <circle cx={cx} cy={cy} r={r} fill="#1f2937" />
    <circle cx={cx} cy={cy} r={r * 0.45} fill="#e5e7eb" />
    <path d={`M${cx - r * 0.7} ${cy}h${r * 1.4}M${cx} ${cy - r * 0.7}v${r * 1.4}`} stroke="#6b7280" strokeWidth="1.5" />
  </g>
);

const Speed = () => <g className="trk-speed" stroke="#d1d5db" strokeWidth="3" strokeLinecap="round"><path d="M1 24h9M0 34h7M3 44h7" /></g>;

/** A delivery truck: a red container behind a white cab. Takes svg position and size, so it can stand inside a scene. */
export function Truck({ moving = true, ...props }) {
  return (
    <svg viewBox="0 0 100 64" aria-hidden="true" overflow="visible" {...props}>
      <g className={moving ? "trk-ride" : ""}>
        {moving && <Speed />}
        <rect x="14" y="8" width="52" height="40" rx="3" fill="#dc2626" />
        <path d="M22 9v38M30 9v38M38 9v38M46 9v38M54 9v38M62 9v38" stroke="#b91c1c" strokeWidth="2.5" />
        <rect x="14" y="8" width="52" height="5" rx="2" fill="#ef4444" />
        <path d="M68 20h16l12 16v12H68z" fill="#f9fafb" stroke="#9ca3af" strokeWidth="1.5" />
        <path d="M72 24h11l8 11H72z" fill="#374151" />
        <path d="M14 48h82" stroke="#4b5563" strokeWidth="4" />
        <rect x="92" y="40" width="5" height="4" rx="1" fill="#fbbf24" />
      </g>
      <Wheel cx={28} cy={52} moving={moving} />
      <Wheel cx={50} cy={52} moving={moving} />
      <Wheel cx={82} cy={52} moving={moving} />
    </svg>
  );
}

/** A motorbike; with its rider and the parcel strapped behind unless it is parked. */
export function Bike({ moving = true, rider = true, ...props }) {
  return (
    <svg viewBox="0 0 100 64" aria-hidden="true" overflow="visible" {...props}>
      <g className={moving ? "trk-ride" : ""}>
        {moving && <Speed />}
        {rider && (
          <>
            <rect x="14" y="14" width="24" height="21" rx="3" fill="#d97706" />
            <path d="M14 14h24v6H14z" fill="#f59e0b" />
            <path d="M26 14v21" stroke="#fde68a" strokeWidth="3" />
          </>
        )}
        <path d="M22 37h22l10 6h10l6-14" fill="none" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M58 32q10-8 18-3l-8 10H58z" fill="#dc2626" />
        <path d="M73 26l9 22M70 24h9" stroke="#374151" strokeWidth="4" strokeLinecap="round" fill="none" />
        {rider && (
          <>
            <path d="M46 34l4-16 11 6 10 2" fill="none" stroke="#1f2937" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M46 34l13 3 3 11" fill="none" stroke="#374151" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="54" cy="10" r="8.5" fill="#dc2626" />
            <path d="M55 10h8" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          </>
        )}
      </g>
      <Wheel cx={24} cy={50} r={11} moving={moving} />
      <Wheel cx={82} cy={50} r={11} moving={moving} />
    </svg>
  );
}

export const Box = ({ x = 0, y = 0, size = 14 }) => (
  <g transform={`translate(${x} ${y}) scale(${size / 14})`}>
    <rect width="14" height="13" rx="1.5" fill="#d97706" />
    <path d="M0 0h14v4H0z" fill="#f59e0b" />
    <path d="M7 0v13" stroke="#fde68a" strokeWidth="2.4" />
  </g>
);
