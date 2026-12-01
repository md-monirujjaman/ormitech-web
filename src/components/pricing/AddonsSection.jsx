import ButtonLink from "@/components/common/ButtonLink";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { formatAddonPrice } from "@/lib/addons.mjs";

// Renders nothing when there are no add-ons (the API has none, or is not deployed yet).
export default function AddonsSection({ addons }) {
  if (!Array.isArray(addons) || addons.length === 0) return null;
  return (
    <section id="addons" aria-labelledby="addons-title" className="scroll-mt-24 border-y border-slate-100 bg-[#F7F9FC] py-20 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="addons-title"
            eyebrow="Add-ons"
            title="Need something your plan doesn’t include?"
            description="Add it on top of your plan. Add-ons are added to your account by the OrmiTech team on request. There is no checkout: tell us what you need and we’ll set it up."
          />
        </Reveal>

        <Stagger as="ul" stagger={0.08} className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {addons.map(addon => {
            const price = formatAddonPrice(addon.priceUsd);
            return (
              <StaggerItem as="li" key={addon.key}>
                <article className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(13,27,61,.04)]">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-navy">{addon.name}</h3>
                    {price && <span className="shrink-0 rounded-full bg-brand/[.08] px-3 py-1 text-sm font-semibold text-brandInk">{price}</span>}
                  </div>
                  {addon.description && <p className="mt-2 text-sm leading-6 text-slate-600">{addon.description}</p>}
                  <p className="mt-4 text-sm font-medium text-navy">
                    {addon.includedIn.length > 0 ? `Already included in: ${addon.includedIn.join(", ")}` : "Not included in any plan"}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/contact?topic=addons" arrow>
            Request an add-on
          </ButtonLink>
          <p className="text-sm text-slate-600">Already have an account? Mention it in your message and we’ll add it for you.</p>
        </div>
      </div>
    </section>
  );
}
