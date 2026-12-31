import AboutAnchorScroll from "./AboutAnchorScroll";
import AboutWhoWeHelp from "./AboutWhoWeHelp";
import AboutServices from "./AboutServices";
import AboutFounder from "./AboutFounder";
import AboutMission from "./AboutMission";
import AboutWhyUs from "./AboutWhyUs";
import AboutHero from "./AboutHero";
import AboutTeam from "./AboutTeam";
import AboutCta from "./AboutCta";

/** Shared by the light and dark About Us pages. */
const AboutUsContent = () => (
    <>
        <AboutAnchorScroll />
        <AboutHero />
        <AboutMission />
        <AboutServices />
        <AboutWhyUs />
        <AboutWhoWeHelp />
        <AboutFounder />
        <AboutTeam />
        <AboutCta />
    </>
);

export default AboutUsContent;
