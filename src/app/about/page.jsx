import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import AboutPage from "@/components/sections/AboutPage";
import FinalCta from "@/components/sections/FinalCta";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "About OrmiTech IT", description: "OrmiTech IT is a Bangladeshi software company, registered in Khulna, building one AI-assisted inbox for WhatsApp, Messenger, Instagram and website chat.", path: "/about" });

export default function About() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <AboutPage />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
