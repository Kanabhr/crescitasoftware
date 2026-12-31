"use client"
import TestimonialItem from "./subComponents/DigitalStudioTestiItem";
import { digitalStudioTestimonials } from "@/data/testimonial-data";
import { testmonial_slider_params } from "@/constant/swiper";
import { Navigation, Pagination } from "swiper/modules";
import { TestimonialStarIcon } from "@/svg/StarIcons";
import { Swiper, SwiperSlide } from "swiper/react";


const DigitalStudioTestimonials = () => {
    return (
        <div className="ca-testimonial-spacing tp-section-bg">
            <div className="ca-testimonial-area pt-135 pb-155">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-5">
                            <div className="ca-testimonial-title-wrap mb-30">
                                <div className="ca-testimonial-review mb-15">
                                    <h3 className="ca-testimonial-ratings tp-ff-inter p-relative reveal-text">4.8
                                        <TestimonialStarIcon />
                                    </h3>
                                    <span className="ca-testimonial-review-count">86+ reviews</span>
                                </div>
                                <h2 className="ca-section-title fs-52 text-white mb-115 reveal-text">Helping world-class<br /> company by creative<br /> design.</h2>
                                <div className="ca-testimonial-navigation">
                                    <span className="ca-testimonial-arrow-prev"><i className="fa-solid fa-arrow-left"></i></span>
                                    <span className="ca-testimonial-arrow-next"><i className="fa-solid fa-arrow-right"></i></span>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-6 col-xl-7">
                            <div className="p-relative">
                                <span className="ca-testimonial-bg-transparent"></span>
                                <div className="ca-testimonial-slider-wrap p-relative mb-30">
                                    <span className="ca-testimonial-pagination"></span>
                                    <div className="ca-testimonial-slider-active">
                                        <Swiper
                                            modules={[Navigation, Pagination]}
                                            {...testmonial_slider_params}
                                        >
                                            {digitalStudioTestimonials.map((item) => (
                                                <SwiperSlide key={item.id}>
                                                    <TestimonialItem item={item} />
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DigitalStudioTestimonials;
