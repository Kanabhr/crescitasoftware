import DigitalStudioTeamAndTestimonials from "@/components/testimonial/DigitalStudioTeamAndTestimonials";
import DigitalStudioPortfolio from "@/components/portfolio/DigitalStudioPortfolio";
import DigitalStudioCtaArea from "@/components/cta/DigitalStudioCtaArea";
import DigitalStudioFaqArea from "@/components/faq/DigitalStudioFaqArea";
import DigitalStudioAbout from "@/components/about/DigitalStudioAbout";
import DigitalStudioBrand from "@/components/brand/DigitalStudioBrand";
import DigitalStudioHero from "@/components/hero/DigitalStudioHero";

import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";


export async function generateMetadata() {
    const metadata = await buildMetadata("/digital-studio");
    return {
        ...metadata,
        title: { absolute: "Crescita Software LLP" },
        openGraph: { ...metadata.openGraph, title: "Crescita Software LLP" },
    };
}

const page = () => {
    return (
        <main>
<BreadcrumbJsonLd path="/digital-studio" />
            <DigitalStudioHero />
            <DigitalStudioAbout />
            <DigitalStudioBrand />
            <DigitalStudioPortfolio />
            <DigitalStudioTeamAndTestimonials />
            <DigitalStudioFaqArea />
            <DigitalStudioCtaArea />
        </main>
    );
};

export default page;
