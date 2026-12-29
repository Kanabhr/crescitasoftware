import { TestimonialDt } from "@/types/custom-dt";

const TestimonialItem = ({ item }: { item: TestimonialDt }) => {
    return (
        <div className="swiper-slide">
            <div className="ca-testimonial-item text-center">
                <span className="ca-testimonial-reviewed d-block">
                    {item.platform}
                </span>
                <span className="d-block mb-30" aria-hidden="true">Crescita Software</span>

                <p className="ca-testimonial-comment mb-30">
                    “ {item.comment} ”
                </p>

                <div className="ca-testimonial-author-name">
                    <b>{item.name}</b>
                    <span className="d-block">{item.designation}</span>
                </div>
            </div>
        </div>
    );
};

export default TestimonialItem;
