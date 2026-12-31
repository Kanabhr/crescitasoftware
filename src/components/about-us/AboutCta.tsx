import { NotchIcon } from "@/svg/NotchIcon";
import AboutButton from "./AboutButton";

const AboutCta = () => (
    <section className="cr-about-section cr-about-cta">
        <NotchIcon className="cr-about-cta-art" />
        <div className="container">
            <h2 className="cr-about-title">Tell us what you want to grow</h2>
            <AboutButton href="mailto:info@crescitasoftware.com" label="Start a project" className="tp-btn-white" />
        </div>
    </section>
);

export default AboutCta;
