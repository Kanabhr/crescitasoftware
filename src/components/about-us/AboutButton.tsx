import SmartLink from "@/components/common/SmartLink";
import { ButtonArrowIcon } from "@/svg";

type Props = { href: string; label: string; className?: string };

const AboutButton = ({ href, label, className = "" }: Props) => {
    const content = (
        <>
            <span>
                <span className="text-1">{label}</span>
                <span className="text-2" aria-hidden="true">{label}</span>
            </span>
            <i>
                <ButtonArrowIcon />
                <ButtonArrowIcon />
            </i>
        </>
    );
    const classes = `tp-btn tp-ff-inter ${className}`;

    // SmartLink only handles site routes
    if (href.startsWith("mailto:") || href.startsWith("#")) return <a className={classes} href={href}>{content}</a>;
    return <SmartLink className={classes} href={href}>{content}</SmartLink>;
};

export default AboutButton;
