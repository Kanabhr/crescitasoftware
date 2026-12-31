import { aboutFounder } from "@/data/about-us-data";
import { NotchIcon } from "@/svg/NotchIcon";
import Image from "next/image";

const AboutFounder = () => (
    <section id="founder" className="cr-about-section cr-about-founder">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-5">
                    <div className="cr-about-founder-photo">
                        {aboutFounder.photo
                            ? <Image src={aboutFounder.photo} alt={aboutFounder.name} fill sizes="(max-width: 991px) 100vw, 42vw" />
                            : <NotchIcon />}
                    </div>
                </div>
                <div className="col-lg-7">
                    <div className="cr-about-founder-note">
                        <h2 className="cr-about-title">A note from our founder</h2>
                        {aboutFounder.note.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        <div className="cr-about-founder-name">{aboutFounder.name}</div>
                        <span>{aboutFounder.role}</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default AboutFounder;
