import DigitalStudioTeamAndTestimonialsView from "./DigitalStudioTeamAndTestimonialsView";
import {
    getDigitalStudioPage,
    getDigitalStudioTeam,
    getDigitalStudioTestimonials,
} from "@/lib/digitalStudio";

const DigitalStudioTeamAndTestimonials = async () => {
    const [page, { items: testimonials, isSample }, team] = await Promise.all([
        getDigitalStudioPage(),
        getDigitalStudioTestimonials(),
        getDigitalStudioTeam(),
    ]);
    // Only the fields the client view uses are sent to the browser.
    const { reviewCount, testimonialHeading, teamLabel, teamHeading } = page;
    return (
        <DigitalStudioTeamAndTestimonialsView
            page={{ reviewCount, testimonialHeading, teamLabel, teamHeading }}
            testimonials={testimonials}
            isSample={isSample}
            team={team}
        />
    );
};

export default DigitalStudioTeamAndTestimonials;
