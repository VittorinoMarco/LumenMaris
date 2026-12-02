import { MonopageHome } from "@/components/lumen/MonopageHome";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <MonopageHome />
    </>
  );
}
