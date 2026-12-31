"use client";

import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import { ButtonArrowIcon } from "@/svg";
import { submitEnquiry } from "@/lib/submitEnquiry";

type ContactFormValues = {
    name: string;
    email: string;
    company?: string;
    website?: string;
    interests: string[];
    budget: string;
    exact?: string;
    timeline?: string;
    message: string;
    fax?: string;
};
const ContactMeForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        control,
    } = useForm<ContactFormValues>({
        defaultValues: {
            interests: [],
        },
    });

    useWatch({ control, name: "interests" });

    const onSubmit = async (data: ContactFormValues) => {
        try {
            const result = await submitEnquiry({ ...data, exactBudget: data.exact, source: "contact-me" });
            toast.success(result.emailSent ? "Message sent successfully!" : "Your message was saved. Email alerts are not configured yet.");
            reset();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "We could not send your message. Please try again.");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-10000px" }} {...register("fax")} />
            <h4 className="tp-contact-me-title tp-ff-sequel-semi-bold mb-25">
                Connect with Me...
            </h4>

            {/* Name */}
            <div className="mb-15">
                <input
                    type="text"
                    className="tp-input"
                    placeholder="Name"
                    {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                    <span className="form-error">{errors.name.message}</span>
                )}
            </div>

            {/* Email */}
            <div className="mb-15">
                <input
                    type="email"
                    className="tp-input"
                    placeholder="Your Email"
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^\S+@\S+$/i,
                            message: "Invalid email address",
                        },
                    })}
                />
                {errors.email && (
                    <span className="form-error">{errors.email.message}</span>
                )}
            </div>
            <div className="mb-15">
                <input
                    type="text"
                    className="tp-input"
                    placeholder="Company Name"
                    {...register("company")}
                />
            </div>
            <div className="mb-45">
                <input
                    type="text"
                    className="tp-input"
                    placeholder="Company Website"
                    {...register("website")}
                />
            </div>
            <h4 className="tp-contact-me-title tp-ff-sequel-semi-bold mb-25">
                {`I'm`} Interested in...
            </h4>

            {/* Interests */}
            <div className="mb-45">
                <div className="tp-contact-me-category mr-180">
                    {[
                        "Branding",
                        "Design Concept",
                        "App Design",
                        "Android Development",
                        "iOS Development",
                        "Web Design",
                        "Logo",
                    ].map((item) => (
                        <label key={item}>
                            <input
                                type="checkbox"
                                value={item}
                                {...register("interests", {
                                    validate: (v) =>
                                        v.length > 0 || "Select at least one interest",
                                })}
                            />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>
                {errors.interests && (
                    <span className="form-error">
                        {errors.interests.message}
                    </span>
                )}
            </div>
            <h4 className="tp-contact-me-title tp-ff-sequel-semi-bold mb-25">
                MY Budget Is :
            </h4>

            {/* Budget */}
            <div className="mb-50">
                <div className="tp-contact-me-category tp-contact-me-budget">
                    {["<15000", "₹ 15000-35000", "₹ 35000-55000", "₹ 55000-100000", "₹ 100000-500000"].map((item) => (
                        <label key={item}>
                            <input
                                type="radio"
                                value={item}
                                {...register("budget", {
                                    required: "Please select a budget",
                                })}
                            />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>
                {errors.budget && (
                    <span className="form-error">{errors.budget.message}</span>
                )}
            </div>

            <input
                type="text"
                className="tp-input mb-15"
                placeholder="Do you have an exact budget?"
                {...register("exact")}
            />

            <input
                type="text"
                className="tp-input mb-15"
                placeholder="What is your timeline ?"
                {...register("timeline")}
            />

            {/* Message */}
            <div className="mb-30">
            <textarea
                className="tp-input tp-textarea"
                placeholder="Message"
                {...register("message", {
                    required: "Message is required",
                })}
            />
            {errors.message && (
                <span className="form-error">{errors.message.message}</span>
                )}
            </div>

            <button
                type="submit"
                className="tp-btn tp-btn-red tp-btn-xl tp-ff-inter d-inline-block"
            >
                <span>
                    <span className="text-1">Submit Message</span>
                    {/* <span className="text-2">Submit Message</span> */}
                </span>
                <i>
                    <ButtonArrowIcon />
                    <ButtonArrowIcon />
                </i>
            </button>
        </form>
    );
};

export default ContactMeForm;
