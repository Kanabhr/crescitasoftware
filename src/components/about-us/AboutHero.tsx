import { aboutHero } from "@/data/about-us-data";
import { NotchIcon } from "@/svg/NotchIcon";
import AboutButton from "./AboutButton";

const arrows = [
    { x: 44, y: 412, size: 44, color: "#a9ccfb" },
    { x: 112, y: 346, size: 68, color: "#ffffff" },
    { x: 206, y: 262, size: 106, color: "#3b8bf5" },
    { x: 340, y: 166, size: 164, color: "#0a1c30" },
    { x: 534, y: 76, size: 252, color: "#ffffff" },
    { x: 816, y: -6, size: 430, color: "#0a1c30" },
];

const AboutHero = () => (
    <section className="cr-about-hero">
        <div className="container">
            <div className="row align-items-end">
                <div className="col-lg-8">
                    <h1 className="cr-about-hero-title">{aboutHero.title}</h1>
                </div>
                <div className="col-lg-4">
                    <div className="cr-about-hero-text">
                        <p>{aboutHero.text}</p>
                        <AboutButton href="#team" label="Meet the team" />
                    </div>
                </div>
            </div>
            <div className="cr-about-hero-art">
                <svg viewBox="0 0 1260 500" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Arrows growing larger from left to right">
                    {arrows.map(({ color, ...arrow }, i) => (
                        <g key={arrow.x} className="cr-about-hero-arrow" style={{ color, animationDelay: `${i * 0.09}s` }}>
                            <NotchIcon {...arrow} />
                        </g>
                    ))}
                </svg>
            </div>
        </div>
    </section>
);

export default AboutHero;
