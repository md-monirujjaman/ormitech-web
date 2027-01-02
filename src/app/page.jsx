import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Hero from "@/components/sections/Hero";
import DashboardShowcase from "@/components/sections/DashboardShowcase";
import OrderJourney from "@/components/sections/OrderJourney";
import TrustedBy from "@/components/sections/TrustedBy";
import MessageFlow from "@/components/sections/MessageFlow";
import LaptopReveal from "@/components/sections/LaptopReveal";
import WhyDifferent from "@/components/sections/WhyDifferent";
import HomeFaq from "@/components/sections/HomeFaq";
import FinalCta from "@/components/sections/FinalCta";
import GlobalConnections from "@/components/sections/GlobalConnections";
import { getWidgetReach } from "@/lib/widgetReach";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, faqSchema, webPageSchema } from "@/lib/seo";
import RelatedGuides from "@/components/seo/RelatedGuides";
import { faq } from "@/data/product";

const homeTitle = "OrmiTech IT | AI Customer Communication Platform";
const homeDescription = "OrmiTech brings Facebook, Instagram, WhatsApp and website chat into one shared inbox, answers routine questions with AI and hands over to your team when it matters.";
export const metadata = buildMetadata({ title: homeTitle, description: homeDescription, path: "/", absoluteTitle: true, ogTitle: "OrmiTech IT: Every conversation. One powerful workspace." });

export default async function Home(){const reach=await getWidgetReach();return <><JsonLd nodes={[webPageSchema({ path: "/", name: homeTitle, description: homeDescription }), faqSchema(faq.items)]}/><Navbar home/><main className="overflow-x-clip"><Hero/><DashboardShowcase/><TrustedBy/><OrderJourney/><section className="border-y border-white/10 bg-[#05060A] py-7"><div className="container-x flex flex-wrap justify-center gap-x-10 gap-y-3 text-xs font-semibold uppercase tracking-[.18em] text-white/35"><span>Facebook</span><span>Instagram</span><span>WhatsApp</span><span>Website Chat</span><span>AI Automation</span><span>Human Teams</span></div></section><WhyDifferent/><MessageFlow/><LaptopReveal/><GlobalConnections initialReach={reach?.people ?? null}/><RelatedGuides latest={3} title="Latest guides" dark/><HomeFaq/><FinalCta/></main><Footer bigWordmark/></>}
