import DigitalStudioBrandSlider from "./DigitalStudioBrandSlider";
import { getDigitalStudioPage } from "@/lib/digitalStudio";

const DigitalStudioBrand = async () => {
    const { brands } = await getDigitalStudioPage();
    return <DigitalStudioBrandSlider logos={brands} />;
};

export default DigitalStudioBrand;
