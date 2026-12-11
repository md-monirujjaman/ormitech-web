import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import LegalDocument from "@/components/legal/LegalDocument";
import { privacyDocument } from "@/data/legalPolicies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Privacy Policy", description: "How OrmiTech handles information on its website and in its WhatsApp, Messenger, Instagram and website-chat platform, including AI replies, cookies and your choices.", path: "/privacy" });

export default function Privacy() {
  return (
    <>
      <Navbar />
      <main>
        <LegalDocument document={privacyDocument} />
      </main>
      <Footer />
    </>
  );
}
