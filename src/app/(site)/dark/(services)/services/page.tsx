import CrescitaServices from "@/components/service/CrescitaServices";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return buildMetadata("/services", {
    fallbackTitle: "IT Services | Crescita Software",
    fallbackDescription: "Explore Crescita Software services across custom software, web and mobile development, product design, cloud, AI automation, commerce, and quality assurance.",
  });
}

export default function ServicesPage() {
  return <>
    <BreadcrumbJsonLd path="/services" />
    <CrescitaServices />
  </>;
}
