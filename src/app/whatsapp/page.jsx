import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import LegalDocument from "@/components/legal/LegalDocument";
import { whatsappDocument } from "@/data/legalPolicies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "WhatsApp with OrmiTech",
  description: "How OrmiTech connects a business's WhatsApp number through the WhatsApp Business Platform (Cloud API) and Embedded Signup, what data is processed, and how AI replies and human handover work.",
  path: "/whatsapp"
});

export default function WhatsAppIntegration() {
  return (
    <>
      <Navbar />
      <main>
        <LegalDocument document={whatsappDocument} />
      </main>
      <Footer />
    </>
  );
}
