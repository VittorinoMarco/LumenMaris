import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contatti",
  description:
    "Scrivi a Lumen Maris, profumeria artistica a San Nicola Arcella, in Calabria. Pre-order dei profumi all'acqua di mare Saracenum e Thalasi.",
  path: "/contatti",
});

export default function ContattiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contatti", path: "/contatti" },
        ])}
      />
      {children}
    </>
  );
}
