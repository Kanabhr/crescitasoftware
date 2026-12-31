import { getDigitalStudioFaq } from "@/lib/faq";
import { getDigitalStudioPage } from "@/lib/digitalStudio";
import SmartLink from "../common/SmartLink";
import { ArrowIconFour } from "@/svg";
import DigitalStudioFaqAccordion from "./DigitalStudioFaqAccordion";

const DigitalStudioFaqArea = async () => {
    const digitalStudioFaq = await getDigitalStudioFaq();
    const page = await getDigitalStudioPage();
    return (
      <div className="ca-faq-area pt-135 pb-145">
            <div className="container">
                <div className="row">
                    {/* LEFT */}
                    <div className="col-lg-5">
                        <div
                            className="ca-faq-title-wrap mb-40 tp_fade_anim"
                            data-delay=".3"
                        >
                            <span className="ca-team-subtitle text-uppercase d-block mb-15">
                                <span>[ </span>{page.faqLabel}<span> ]</span>
                            </span>
                            <h2 className="ca-section-title mb-15">{page.faqHeading}</h2>
                            <p className="tp-faq-dec text-white mb-35">
                                {page.faqText}
                            </p>

                            <SmartLink
                                href={page.faqButtonLink}
                                className="tp-btn tp-btn-xl tp-btn-grey tp-btn-switch-animation"
                            >
                                <span className="d-flex align-items-center justify-content-center">
                                    <span className="btn-text">{page.faqButtonText}</span>

                                    {[1, 2].map((i) => (
                                        <span key={i} className="btn-icon">
                                            <ArrowIconFour />
                                        </span>
                                    ))}
                                </span>
                            </SmartLink>
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="col-xl-7">
                        <div className="tp-faq ml-115">
                            <DigitalStudioFaqAccordion items={digitalStudioFaq} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default DigitalStudioFaqArea;
