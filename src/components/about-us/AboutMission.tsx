import { aboutMission } from "@/data/about-us-data";

const AboutMission = () => (
    <section id="mission" className="cr-about-section">
        <div className="container">
            <div className="cr-about-mission">
                <div className="tp_fade_anim" data-delay=".2">
                    <h2 className="cr-about-label">Our mission</h2>
                    <p className="cr-about-statement">{aboutMission.mission}</p>
                </div>
                <div className="tp_fade_anim" data-delay=".3">
                    <h2 className="cr-about-label">Our vision</h2>
                    <p className="cr-about-statement">{aboutMission.vision}</p>
                </div>
            </div>
            <div className="cr-about-values">
                {aboutMission.values.map((value) => (
                    <div key={value.title}>
                        <h3>{value.title}</h3>
                        <p>{value.text}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default AboutMission;
