import DigitalStudioTeamAndTestimonialsView from "./DigitalStudioTeamAndTestimonialsView";
import {
    getDigitalStudioPage,
    getDigitalStudioTeam,
    getDigitalStudioTestimonials,
} from "@/lib/digitalStudio";

const DigitalStudioTeamAndTestimonials = async () => {
    const [page, testimonials, team] = await Promise.all([
        getDigitalStudioPage(),
        getDigitalStudioTestimonials(),
        getDigitalStudioTeam(),
    ]);
    // Only the fields the client view uses are sent to the browser.
    const { reviewRating, reviewCount, testimonialHeading, teamLabel, teamHeading } = page;
    return (
        <DigitalStudioTeamAndTestimonialsView
            page={{ reviewRating, reviewCount, testimonialHeading, teamLabel, teamHeading }}
            testimonials={testimonials}
            team={team}
        />
    );
};

export default DigitalStudioTeamAndTestimonials;
