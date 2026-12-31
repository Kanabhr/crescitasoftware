import TeamCard from "./subComponents/TeamCard";
import { getDigitalStudioTeam } from "@/lib/digitalStudio";

const TeamArea = async () => {
    const team = await getDigitalStudioTeam();

    return (
        <div className="ca-team-area pb-115">
            <div className="container">
                <div className="row">
                    {/* single team item */}
                    {
                        team.map((item) => (
                            <TeamCard key={item.id} item={item} />
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default TeamArea;