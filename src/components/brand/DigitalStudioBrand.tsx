"use client";
import { brand_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import Link from "next/link";

const brandLogos = [
    { img: "/assets/img/brand/new/y-med-white.png", alt: "Y-Med", width: 150, height: 58 },
    { img: "/assets/img/brand/new/panzer-it-white.png", alt: "Panzer IT", width: 150, height: 58 },
    { img: "/assets/img/brand/new/nutri-buddy-white.png", alt: "Nutri Buddy", width: 150, height: 58 },
    { img: "/assets/img/brand/new/navya-class-white.png", alt: "Navya Class", width: 150, height: 58 },
    { img: "/assets/img/brand/new/mindward-white.png", alt: "Mindward", width: 150, height: 58 },
    { img: "/assets/img/brand/new/kookies-coco-bark-white.png", alt: "Kookies Coco Bark", width: 150, height: 58 },
    { img: "/assets/img/brand/new/bharat-biomer-white.png", alt: "Bharat Biomer", width: 150, height: 58 },
    { img: "/assets/img/brand/new/beyond-body-white.png", alt: "Beyond Body", width: 150, height: 58 },
];

const repeatedLogos = [...brandLogos, ...brandLogos, ...brandLogos];

const DigitalStudioBrand = () => {
    return (
        <div className="ca-brand-area">
            <div className="ca-brand-slider-active tp-slider-transtion">
                <Swiper
                    modules={[Autoplay, FreeMode]}
                    {...brand_slider_params}
                >
                    {repeatedLogos.map((brand, index) => (
                        <SwiperSlide key={index}>
                            <Link href="#" className="ca-brand-logo">
                                <Image
                                    src={brand.img}
                                    width={brand.width}
                                    height={brand.height}
                                    alt={brand.alt}
                                    className="ca-brand-logo-white"
                                    style={{ objectFit: "contain" }}
                                />
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default DigitalStudioBrand;
