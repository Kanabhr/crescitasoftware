"use client";
import { aboutReasons } from "@/data/about-us-data";
import { NotchIcon } from "@/svg/NotchIcon";
import { useState } from "react";

const AboutWhyUs = () => {
    const [active, setActive] = useState(0);

    return (
        <section id="why-us" className="cr-about-section">
            <div className="container">
                <h2 className="cr-about-title">Why businesses<br /> choose Crescita</h2>
                <div className="cr-about-panels">
                    {aboutReasons.map((reason, i) => (
                        <button
                            key={reason.title}
                            type="button"
                            className={`cr-about-panel cr-about-panel-${i + 1}`}
                            aria-expanded={active === i}
                            onClick={() => setActive(i)}
                            onPointerEnter={(e) => {
                                // Hover opens a panel only where panels sit side by side
                                if (e.pointerType === "mouse" && window.innerWidth >= 992) setActive(i);
                            }}
                        >
                            <NotchIcon />
                            <span className="cr-about-panel-title">{reason.title}</span>
                            <span className="cr-about-panel-text">{reason.text}</span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutWhyUs;
