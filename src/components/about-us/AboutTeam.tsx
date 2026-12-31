import CommonSingleTeamItem from "@/components/team/subComponents/CommonSingleTeamItem";
import { aboutClients } from "@/data/about-us-data";
import { getDigitalStudioPage, getDigitalStudioTeam } from "@/lib/digitalStudio";
import MultiLine from "@/components/common/MultiLine";
import AboutButton from "./AboutButton";
import Image from "next/image";

const AboutTeam = async () => {
    const [{ teamHeading }, team] = await Promise.all([getDigitalStudioPage(), getDigitalStudioTeam(4)]);
    return (
        <section id="team" className="cr-about-section cr-about-team tp-section-bg">
            <div className="container">
                <div className="cr-about-team-top">
                    <h2 className="cr-about-team-title"><MultiLine text={teamHeading} /></h2>
                    <AboutButton href="/team" label="View full team" className="tp-btn-white" />
                </div>
                <div className="row">
                    {team.map((member) => <CommonSingleTeamItem key={member.id} item={member} />)}
                </div>
                <div className="cr-about-clients">
                    <p>Businesses we have worked with</p>
                    <ul>
                        {aboutClients.map((client) => (
                            <li key={client.alt}>
                                <Image src={client.src} alt={client.alt} width={150} height={58} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default AboutTeam;
