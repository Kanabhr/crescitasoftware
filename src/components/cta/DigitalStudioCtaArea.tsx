import SmartLink from "../common/SmartLink";
import { ButtonArrowIcon } from "@/svg";
import FishAnimation from "./FishAnimation";

const DigitalStudioCtaArea = () => {
    return (
        <div className="ca-testimonial-spacing fix tp-section-bg">
            <section className="ca-cta-area ca-cta-spacing p-relative z-index-1">
                <FishAnimation />
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="ca-cta-content">
                                <p className="ca-cta-eyebrow">Have a project in mind?</p>
                                <h2 className="ca-cta-title reveal-text">
                                    <span>Let’s talk about</span>
                                    <span>your <em>project.</em></span>
                                </h2>
                                <p className="ca-cta-copy">Share your idea with us. We’ll help you turn it into something real.</p>
                                <div className="tp_fade_anim" data-delay=".35" data-fade-from="bottom">
                                    <SmartLink className="tp-btn tp-btn-red tp-ff-inter ca-cta-button" href="/contact-us">
                                        <span>
                                            <span className="text-1">Contact Us</span>
                                            <span className="text-2">Contact Us</span>
                                        </span>
                                        <i>
                                            <ButtonArrowIcon />
                                            <ButtonArrowIcon />
                                        </i>
                                    </SmartLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DigitalStudioCtaArea;
