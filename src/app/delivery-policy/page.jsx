import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import LegalDocument from "@/components/legal/LegalDocument";
import { deliveryDocument } from "@/data/legalPolicies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Delivery Policy", description: "How and when OrmiTech IT delivers a plan or AI credits after you pay: online, with no physical shipping.", path: "/delivery-policy" });

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <LegalDocument document={deliveryDocument} />
      </main>
      <Footer />
    </>
  );
}
