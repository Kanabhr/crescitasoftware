import AboutUsContent from "@/components/about-us/AboutUsContent";

import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";


export async function generateMetadata() {
    return buildMetadata("/about-us");
}

const page = () => {
    return (
        <main>
            <BreadcrumbJsonLd path="/about-us" />
            <AboutUsContent />
        </main>
    );
};

export default page;
