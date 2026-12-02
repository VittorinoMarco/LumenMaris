import { ProfumiPageContent } from "@/components/lumen/ProfumiPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Profumi all'acqua di mare",
  description:
    "Saracenum e Thalasi, la collezione Lumen Maris: profumeria artistica e underwater parfum affinati a 35 metri nel Tirreno calabrese. Pre-order.",
  path: "/profumi",
});

export default function ProfumiPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Profumi all'acqua di mare", path: "/profumi" },
        ])}
      />
      <ProfumiPageContent />
    </>
  );
}
