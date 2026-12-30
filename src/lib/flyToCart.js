/**
 * The product's picture flies from where it is into the cart, and the cart gives a small bump. When the header's cart has scrolled out
 * of sight, a passing cart with the new count is shown at the top corner so the picture has somewhere to land. Purely decoration:
 * the item is already in the cart before this runs, and nothing happens where motion is turned off or cannot be animated.
 */
const visible = element => {
  const box = element?.getBoundingClientRect();
  return box && box.width > 0 && box.bottom > 0 && box.top < window.innerHeight ? box : null;
};

const bump = element => element.animate([{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(0.9)" }, { transform: "scale(1)" }], { duration: 450, easing: "ease-out" });

function passingCart(count) {
  const chip = document.createElement("div");
  chip.setAttribute("aria-hidden", "true");
  chip.className = "fixed right-4 top-4 z-50 grid h-12 w-12 place-items-center rounded-full bg-neutral-900 text-base font-bold text-white shadow-lg";
  chip.textContent = `🛒${count}`;
  document.body.appendChild(chip);
  return chip;
}

export function flyToCart({ image, button, count }) {
  if (typeof Element === "undefined" || !Element.prototype.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const from = visible(document.querySelector("[data-product-photo] img")) ?? visible(button);
  if (!from) return;
  const header = [...document.querySelectorAll("[data-cart]")].find(visible);
  const target = header ?? passingCart(count);
  const to = target.getBoundingClientRect();

  const size = Math.min(from.width, from.height, 220);
  const flyer = document.createElement(image ? "img" : "div");
  if (image) flyer.src = image;
  flyer.setAttribute("aria-hidden", "true");
  flyer.className = "pointer-events-none fixed z-[60] rounded-2xl border border-neutral-200 bg-white object-contain shadow-xl";
  Object.assign(flyer.style, { left: `${from.left + (from.width - size) / 2}px`, top: `${from.top + (from.height - size) / 2}px`, width: `${size}px`, height: `${size}px` });
  document.body.appendChild(flyer);

  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);
  const flight = flyer.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${x * 0.45}px, ${y * 0.55 - 90}px) scale(0.55)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${x}px, ${y}px) scale(0.08)`, opacity: 0.5 }
    ],
    { duration: 800, easing: "cubic-bezier(0.45, 0, 0.55, 1)" }
  );
  flight.onfinish = () => {
    flyer.remove();
    bump(target);
    if (!header) window.setTimeout(() => target.remove(), 1200);
  };
}
