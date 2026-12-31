"use client";
import { brand_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import Link from "next/link";
import type { DigitalStudioBrand } from "@/lib/digitalStudio";

const DigitalStudioBrandSlider = ({ logos }: { logos: DigitalStudioBrand[] }) => {
    // Repeated so the endless loop always has enough slides.
    const repeatedLogos = [...logos, ...logos, ...logos];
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
                                    src={brand.src}
                                    width={brand.width}
                                    height={brand.height}
                                    alt={brand.alt}
                                    className={brand.isWhite ? "ca-brand-logo-white" : undefined}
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

export default DigitalStudioBrandSlider;
