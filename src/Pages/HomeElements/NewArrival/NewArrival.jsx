
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { NavLink } from "react-router";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { FaArrowRight } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

const NewArrival = () => {
    const axiosSecure = useAxiosSecure();

    const {
        data: products = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["newProducts"],
        queryFn: async () => {
            const res = await axiosSecure.get("/products");

            return res.data.filter((product) =>
                product.categories?.includes("New arrival")
            );
        },
    });

    if (isLoading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-10 flex items-center justify-center gap-2.5 text-sm text-slate-500">
                <span className="loading loading-spinner loading-sm text-[#3DA25E]" />
                <span>Loading new arrivals...</span>
            </div>
        );
    }

    if (isError) {
        return (
            <p className="text-center py-10 text-sm text-red-500">
                Failed to load new arrivals.
            </p>
        );
    }

    return (
        <section className="max-w-7xl mx-auto px-4 py-10 font-sans">
            {/* Section Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-6 rounded-full bg-[#3DA25E]" />

                    <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                        New Arrivals
                    </h1>
                </div>

                <NavLink
                    to={`/category/${encodeURIComponent("New arrival")}`}
                    className="text-sm font-semibold text-[#197838] hover:text-[#3DA25E] hover:underline flex items-center gap-1.5 transition"
                >
                    <span>See All</span>
                    <FaArrowRight className="text-xs" />
                </NavLink>
            </div>

            {products.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 py-10 text-center text-sm text-slate-500">
                    No new arrivals available right now.
                </div>
            ) : (
                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={16}
                    slidesPerView={1}
                    pagination={{
                        clickable: true,
                    }}
                    loop={products.length > 3}
                    autoplay={{
                        delay: 2800,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 2,
                            spaceBetween: 24,
                        },
                    }}
                    className="popularSwiper pb-11!"
                >
                    {products.map((product) => {
                        // Get all valid variants
                        const variants = (product.variants || []).filter(
                            (variant) => Number(variant.price) > 0
                        );

                        // Find lowest and highest selling prices
                        const prices = variants.map((variant) =>
                            Number(variant.price)
                        );

                        const lowestPrice = prices.length
                            ? Math.min(...prices)
                            : 0;

                        const highestPrice = prices.length
                            ? Math.max(...prices)
                            : 0;

                        // Find the highest discount among variants
                        const discounts = variants
                            .filter(
                                (variant) =>
                                    Number(variant.oldPrice) >
                                    Number(variant.price)
                            )
                            .map((variant) =>
                                Math.round(
                                    ((Number(variant.oldPrice) -
                                        Number(variant.price)) /
                                        Number(variant.oldPrice)) *
                                        100
                                )
                            );

                        const maxDiscount = discounts.length
                            ? Math.max(...discounts)
                            : 0;

                        const hasDiscount = maxDiscount > 0;

                        return (
                            <SwiperSlide
                                key={product._id}
                                className="h-auto"
                            >
                                <NavLink
                                    to={`/details/${product._id}`}
                                    className="block group h-full"
                                >
                                    <div className="relative h-full flex items-center gap-5 sm:gap-7 bg-gradient-to-r from-white via-white to-amber-50/35 border border-slate-200/80 rounded-2xl p-4 sm:p-6 hover:border-[#3DA25E]/60 hover:shadow-md transition-all duration-200 overflow-hidden">

                                        {/* New Arrival Badge */}
                                        <span className="absolute top-0 right-0 inline-flex items-center gap-1.5 bg-[#3DA25E] text-white text-xs font-bold px-3.5 py-1.5 rounded-bl-xl shadow-2xs">
                                            <HiSparkles className="text-sm" />
                                            <span>New Arrival</span>
                                        </span>

                                        {/* Product Image */}
                                        <div className="relative w-32 h-36 sm:w-44 sm:h-48 shrink-0 flex items-center justify-center bg-white rounded-xl p-2 overflow-hidden">
                                            <img
                                                src={product.photo}
                                                alt={product.name}
                                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                                loading="lazy"
                                            />
                                        </div>

                                        {/* Product Info */}
                                        <div className="flex-1 min-w-0 pt-4 sm:pt-2 space-y-2.5">

                                            <h2 className="font-bold text-lg sm:text-2xl text-slate-800 group-hover:text-[#197838] transition line-clamp-2 leading-snug">
                                                {product.name}
                                            </h2>

                                            {variants.length > 0 ? (
                                                <>
                                                    {/* Price Range */}
                                                    <div className="flex items-baseline gap-2 flex-wrap">
                                                        <span className="text-xl sm:text-2xl font-extrabold text-[#3DA25E]">
                                                            {lowestPrice === highestPrice
                                                                ? `৳${lowestPrice.toLocaleString("en-BD")}`
                                                                : `৳${lowestPrice.toLocaleString("en-BD")} - ৳${highestPrice.toLocaleString("en-BD")}`}
                                                        </span>
                                                    </div>

                                                    {/* Discount and Options */}
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        {hasDiscount && (
                                                            <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-md">
                                                                Up to {maxDiscount}% OFF
                                                            </span>
                                                        )}

                                                        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                                                            {variants.length} {variants.length === 1 ? "Option" : "Options"}
                                                        </span>
                                                    </div>
                                                </>
                                            ) : (
                                                <p className="text-sm text-slate-400">
                                                    Price unavailable
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </NavLink>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            )}
        </section>
    );
};

export default NewArrival;
