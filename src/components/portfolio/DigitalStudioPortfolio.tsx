import DigitalStudioPortfolioItem from "./subComponents/DigitalStudioPortfolioItem";
import { getDigitalStudioPage, getDigitalStudioPortfolio } from "@/lib/digitalStudio";
import { PortfolioStarIcon } from "@/svg";

const DigitalStudioPortfolio = async () => {
    const page = await getDigitalStudioPage();
    const displayPortfolioItem = await getDigitalStudioPortfolio();

    return (
        <div className="ca-portfolio-area portfolio-area pt-160 pb-130">
            <div className="container">

                {/* title */}
                <div className="row">
                    <div className="col-xxl-6 col-xl-6 offset-xxl-3 offset-xl-4">
                        <div className="ca-portfolio-main-title-wrap">
                            <h2 className="ca-portfolio-main-title tp-ff-sequel-bold-head portfolio-text">
                                Our
                                <span>
                                    {page.portfolioHeading} <PortfolioStarIcon />
                                </span>
                                <br /> {page.portfolioSubheading}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* portfolio items */}
                <div className="row">
                    {displayPortfolioItem.map((item) => (
                        <DigitalStudioPortfolioItem {...item} key={item.key} />
                    ))}
                </div>

            </div>
        </div>
    );
};

export default DigitalStudioPortfolio;
