import SmartLink from "@/components/common/SmartLink";
import { aboutServices } from "@/data/about-us-data";
import { ServiceArrowIcon } from "@/svg";
import AboutButton from "./AboutButton";

const AboutServices = () => (
    <section id="services" className="cr-about-section cr-about-services">
        <div className="container">
            <div className="row">
                <div className="col-lg-4">
                    <div className="cr-about-services-intro">
                        <h2 className="cr-about-title">What we do</h2>
                        <p>Four services, one team.</p>
                        <AboutButton href="/service" label="All services" />
                    </div>
                </div>
                <div className="col-lg-8">
                    <ul className="cr-about-services-list">
                        {aboutServices.map((service) => (
                            <li key={service.title}>
                                <SmartLink href={service.href}>
                                    <h3>{service.title}</h3>
                                    <p>{service.text}</p>
                                    <ServiceArrowIcon />
                                </SmartLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    </section>
);

export default AboutServices;
