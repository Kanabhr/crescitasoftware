"use client";
import { aboutAudiences } from "@/data/about-us-data";
import { NotchIcon } from "@/svg/NotchIcon";
import { useRef, useState, type KeyboardEvent } from "react";

const AboutWhoWeHelp = () => {
    const [active, setActive] = useState(0);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);
    const item = aboutAudiences[active];

    const handleKeyDown = (e: KeyboardEvent, index: number) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        const next = (index + step + aboutAudiences.length) % aboutAudiences.length;
        setActive(next);
        tabs.current[next]?.focus();
    };

    return (
        <section id="who-we-help" className="cr-about-section pt-0">
            <div className="container">
                <h2 className="cr-about-title">Who we help</h2>
                <div className="cr-about-tabs" role="tablist" aria-label="Type of business">
                    {aboutAudiences.map((audience, i) => (
                        <button
                            key={audience.name}
                            ref={(el) => { tabs.current[i] = el; }}
                            type="button"
                            role="tab"
                            id={`audience-tab-${i}`}
                            aria-controls="audience-panel"
                            aria-selected={active === i}
                            tabIndex={active === i ? 0 : -1}
                            onClick={() => setActive(i)}
                            onKeyDown={(e) => handleKeyDown(e, i)}
                        >
                            {audience.name}
                        </button>
                    ))}
                </div>
                <div className="cr-about-case" id="audience-panel" role="tabpanel" aria-labelledby={`audience-tab-${active}`}>
                    <div className="cr-about-case-content">
                        <h3>{item.title}</h3>
                        <dl>
                            <div>
                                <dt>Where you are now</dt>
                                <dd>{item.situation}</dd>
                            </div>
                            <div>
                                <dt>What we build</dt>
                                <dd>{item.solution}</dd>
                            </div>
                        </dl>
                    </div>
                    <svg className="cr-about-case-art" viewBox="0 0 400 400" aria-hidden="true">
                        {item.arrows.map(([x, y, size, color]) => (
                            <NotchIcon key={`${x}-${y}`} x={x} y={y} size={size} style={{ color }} />
                        ))}
                    </svg>
                </div>
            </div>
        </section>
    );
};

export default AboutWhoWeHelp;
