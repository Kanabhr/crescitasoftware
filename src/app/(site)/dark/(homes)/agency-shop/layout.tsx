import DigitalStudioFooter from "@/layouts/footers/DigitalStudioFooter";
import AgencyShopShell from "@/layouts/AgencyShopShell";

export default function AgencyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <AgencyShopShell footer={<DigitalStudioFooter />}>{children}</AgencyShopShell>;
}
