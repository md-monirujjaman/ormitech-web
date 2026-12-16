import Link from "next/link";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import FooterWordmark from "@/components/common/FooterWordmark";
import HomeWordmark from "@/components/common/HomeWordmark";
import NewsletterForm from "@/components/common/NewsletterForm";
import { FooterBrand, FooterLink, FooterSocials } from "@/components/common/FooterInteractive";
import { business, tradeLicenseLine } from "@/data/business";
import { appLinks, authLinks, socialProfiles } from "@/data/site";
import { interTight } from "@/styles/fonts";

const columns = [
  ["Product", [["Overview", "/product"], ["AI Chatbot", "/features/ai-chatbot"], ["How It Works", "/how-it-works"], ["Pricing Plans", "/pricing"]]],
  ["Solutions", [["WhatsApp AI Bot", "/solutions/whatsapp-ai-chatbot"], ["WhatsApp Integration", "/whatsapp"], ["Facebook Automation", "/solutions/facebook-messenger-automation"], ["Instagram DM Flows", "/solutions/instagram-dm-automation"], ["Ecommerce Chatbot", "/solutions/ecommerce-chatbot"]]],
  ["Resources", [["Documentation", appLinks.docs], ["Blog & Guides", "/blog"], ["Help & FAQ", "/faq"], ["About Us", "/about"], ["Client Login", authLinks.login]]]
];

const legal = [
  ["Privacy Policy", "/privacy"],
  ["Terms & Conditions", "/terms"],
  ["Return & Refund", "/refund-policy"],
  ["Delivery Policy", "/delivery-policy"],
  ["Data Deletion", "/data-deletion"],
  // There is no separate cookie page: cookies are covered in the "Cookies" section of the privacy policy.
  ["Cookie Policy", "/privacy#cookies"]
];

const socials = ["Facebook", "Instagram", "LinkedIn", "YouTube", "X"].map((name, index) => [name, socialProfiles[index]]);

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F43F5E]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090D]";
const linkClass = `rounded-sm transition-colors hover:text-white focus-visible:text-white ${ring}`;

function ColumnHeading({ children }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="text-[14.5px] font-semibold tracking-wide text-white">{children}</h3>
      <span aria-hidden className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#F43F5E] to-transparent" />
    </div>
  );
}

// `bigWordmark` is only passed from the home page: it swaps the small drawn wordmark for the large glowing one.
export default function Footer({ bigWordmark = true }) {
  return (
    <footer className={`${interTight.className} relative w-full overflow-hidden border-t border-white/[.07] bg-[#09090D] text-[#F8FAFC] antialiased`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-72 [background:radial-gradient(60%_55%_at_50%_0%,rgba(225,29,72,.14)_0%,rgba(158,31,56,.05)_45%,rgba(9,9,13,0)_100%)]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-10 pt-20 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 pb-16 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div className="flex flex-col gap-5">
              <FooterBrand />
              <div className="flex flex-col gap-2.5">
                <p className="max-w-[340px] text-[15.5px] font-semibold leading-[1.45] text-[#F4F4F5]">Everything your customer conversations need.</p>
                <p className="max-w-[340px] text-[13.5px] leading-[1.65] text-[#A1A1AA]">Unify WhatsApp, Messenger, Instagram &amp; web chat in one AI-powered workspace.</p>
              </div>
            </div>
            <NewsletterForm />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-[0.9fr_1.4fr_0.95fr_1.25fr] lg:pl-8">
            {columns.map(([title, links]) => (
              <nav key={title} aria-label={title} className="flex flex-col gap-5">
                <ColumnHeading>{title}</ColumnHeading>
                <ul className="flex flex-col gap-3.5 text-[13.5px] text-[#A1A1AA]">
                  {links.map(([label, href]) => (
                    <li key={label}><FooterLink href={href}>{label}</FooterLink></li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 flex flex-col gap-5 sm:col-span-1">
              <ColumnHeading>Connect</ColumnHeading>
              <div className="flex flex-col gap-3.5 text-[13.5px] text-[#A1A1AA]">
                <a href="mailto:support@ormitechit.com" className={`inline-flex items-center gap-2.5 [overflow-wrap:anywhere] ${linkClass}`}>
                  <svg aria-hidden focusable="false" className="h-4 w-4 shrink-0 text-[#F43F5E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                  <span>support@ormitechit.com</span>
                </a>
                <p className="inline-flex items-start gap-2.5 text-[13px] leading-snug text-[#A1A1AA]">
                  <svg aria-hidden focusable="false" className="mt-px h-4 w-4 shrink-0 text-[#F43F5E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h6" /></svg>
                  <span>{tradeLicenseLine}</span>
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B8B95]">Follow Us</span>
                <FooterSocials profiles={socials} />
              </div>
            </div>
          </div>
        </div>

        {bigWordmark ? <HomeWordmark /> : <FooterWordmark />}

        <div className="flex flex-col items-center justify-between gap-4 border-t border-dashed border-white/[.12] pt-7 sm:flex-row">
          <p className="text-[13px] text-[#8B8B95]">© {new Date().getFullYear()} <span className="font-medium text-[#E4E4E7]">OrmiTech IT</span>. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[13px] text-[#A1A1AA]">
            {legal.map(([label, href]) => (
              <Link key={label} href={href} className={linkClass}>{label}</Link>
            ))}
            <CookieSettingsButton className={linkClass} />
          </nav>
        </div>
        <p className="mt-5 text-center text-[12.5px] leading-relaxed text-[#8B8B95] sm:text-right">
          {tradeLicenseLine} · {business.address}
        </p>
      </div>
    </footer>
  );
}
