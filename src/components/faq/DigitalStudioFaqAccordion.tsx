"use client";

import { useState } from "react";
import { FaqItemDt } from "@/types/custom-dt";

const DigitalStudioFaqAccordion = ({ items }: { items: FaqItemDt[] }) => {
    const [openId, setOpenId] = useState<string | null>(
        items.find((item) => item.isOpen)?.id ?? null
    );

    return (
        <div className="accordion" id="digitalStudioFaqAccordion">
            {items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `digitalStudioFaq-${item.id}`;

                return (
                    <div key={item.id} className="tp-faq-item tp_fade_anim" data-delay=".3">
                        <h2 className="accordion-header">
                            <button
                                className={`tp-faq-button ${isOpen ? "" : "collapsed"}`}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpenId(isOpen ? null : item.id)}
                            >
                                {item.question}
                            </button>
                        </h2>

                        <div
                            id={panelId}
                            className={`tp-faq-collapse collapse ${isOpen ? "show" : ""}`}
                            aria-hidden={!isOpen}
                        >
                            <div className="tp-faq-body">
                                <p>{item.answer}</p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default DigitalStudioFaqAccordion;
