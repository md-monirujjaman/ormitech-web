import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import LegalDocument from "@/components/legal/LegalDocument";
import { aboutDocument } from "@/data/legalPolicies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "About OrmiTech IT", description: "OrmiTech IT is a Bangladeshi software company, registered in Khulna, building one AI-assisted inbox for WhatsApp, Messenger, Instagram and website chat.", path: "/about" });

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <LegalDocument document={aboutDocument} />
      </main>
      <Footer />
    </>
  );
}
