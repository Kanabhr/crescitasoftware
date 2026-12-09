import SmartLink from "../common/SmartLink";
import { ButtonArrowIcon } from "@/svg";
import FishAnimation from "./FishAnimation";
import { getDigitalStudioPage } from "@/lib/digitalStudio";

const DigitalStudioCtaArea = async () => {
    const page = await getDigitalStudioPage();
    return (
        <div className="ca-testimonial-spacing fix tp-section-bg">
            <section className="ca-cta-area ca-cta-spacing p-relative z-index-1">
                <FishAnimation />
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="ca-cta-content">
                                <p className="ca-cta-eyebrow">{page.ctaEyebrow}</p>
                                <h2 className="ca-cta-title reveal-text">
                                    <span>{page.ctaTitleLine1}</span>
                                    <span>{page.ctaTitleLine2} <em>{page.ctaTitleHighlight}</em></span>
                                </h2>
                                <p className="ca-cta-copy">{page.ctaCopy}</p>
                                <div className="tp_fade_anim" data-delay=".35" data-fade-from="bottom">
                                    <SmartLink className="tp-btn tp-btn-red tp-ff-inter ca-cta-button" href={page.ctaButtonLink}>
                                        <span>
                                            <span className="text-1">{page.ctaButtonText}</span>
                                            <span className="text-2">{page.ctaButtonText}</span>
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
