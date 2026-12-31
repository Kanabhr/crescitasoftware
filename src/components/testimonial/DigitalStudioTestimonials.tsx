import DigitalStudioTestimonialsView from "./DigitalStudioTestimonialsView";
import { getDigitalStudioPage, getDigitalStudioTestimonials } from "@/lib/digitalStudio";

const DigitalStudioTestimonials = async () => {
    const [page, { items: testimonials, isSample }] = await Promise.all([
        getDigitalStudioPage(),
        getDigitalStudioTestimonials(),
    ]);
    // Only the fields the client view uses are sent to the browser.
    const { reviewCount, testimonialHeading } = page;
    return (
        <DigitalStudioTestimonialsView
            page={{ reviewCount, testimonialHeading }}
            testimonials={testimonials}
            isSample={isSample}
        />
    );
};

export default DigitalStudioTestimonials;
