import CrescitaServiceDetail from "@/components/service/CrescitaServiceDetail";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { crescitaServices, getCrescitaService } from "@/data/crescita-services";
import { buildMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return crescitaServices.map(({ slug }) => ({ id: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const service = getCrescitaService(id);
  if (!service) return buildMetadata("/services", { fallbackTitle: "Service | Crescita Software" });
  return buildMetadata(`/service-details/${service.slug}`, {
    fallbackTitle: `${service.title} | Crescita Software`,
    fallbackDescription: service.summary,
  });
}

export default async function ServiceDetailsPage({ params }: Props) {
  const { id } = await params;
  const service = getCrescitaService(id);
  if (!service) notFound();

  return <>
    <BreadcrumbJsonLd path={`/service-details/${service.slug}`} />
    <CrescitaServiceDetail service={service} />
  </>;
}
