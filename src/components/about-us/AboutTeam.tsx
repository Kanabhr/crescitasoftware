import CommonSingleTeamItem from "@/components/team/subComponents/CommonSingleTeamItem";
import { aboutClients } from "@/data/about-us-data";
import { teamData } from "@/data/team-data";
import AboutButton from "./AboutButton";
import Image from "next/image";

const AboutTeam = () => (
    <section id="team" className="cr-about-section cr-about-team tp-section-bg">
        <div className="container">
            <div className="cr-about-team-top">
                <h2 className="cr-about-team-title">Meet the <br />talented team</h2>
                <AboutButton href="/team" label="View full team" className="tp-btn-white" />
            </div>
            <div className="row">
                {teamData.slice(0, 4).map((member) => <CommonSingleTeamItem key={member.id} item={member} />)}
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

export default AboutTeam;
