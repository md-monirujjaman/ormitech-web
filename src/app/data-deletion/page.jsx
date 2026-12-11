import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import LegalDocument from "@/components/legal/LegalDocument";
import { dataDeletionDocument } from "@/data/legalPolicies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Data Deletion Instructions", description: "How to disconnect a channel, close a workspace and ask OrmiTech to delete your data, and what each step does and does not remove.", path: "/data-deletion" });

export default function DataDeletion() {
  return (
    <>
      <Navbar />
      <main>
        <LegalDocument document={dataDeletionDocument} />
      </main>
      <Footer />
    </>
  );
}
