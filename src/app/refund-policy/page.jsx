import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import LegalDocument from "@/components/legal/LegalDocument";
import { refundDocument } from "@/data/legalPolicies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Return & Refund Policy", description: "When OrmiTech IT refunds a subscription or a credit purchase, how to ask, and how long it takes.", path: "/refund-policy" });

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <LegalDocument document={refundDocument} />
      </main>
      <Footer />
    </>
  );
}
