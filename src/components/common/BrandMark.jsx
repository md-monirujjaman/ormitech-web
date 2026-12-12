// The small OrmiTech mark as a badge. "black" is the white mark on a black disc (for the dark site), "white" the black mark on a white disc,
// "red" the white mark on the brand red.
const SOURCES = { black: "/brand/mark-on-black.png", white: "/brand/mark-on-white.png", red: "/brand/mark-on-red.png" };

export default function BrandMark({ tone = "black", className = "", style }) {
  return <img src={SOURCES[tone] ?? SOURCES.black} alt="" width={256} height={256} aria-hidden="true" draggable={false} className={`shrink-0 ${className}`.trim()} style={style} />;
}
