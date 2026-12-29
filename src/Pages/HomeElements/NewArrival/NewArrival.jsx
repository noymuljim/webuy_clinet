
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { NavLink } from "react-router";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { FaArrowRight } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";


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
            <div className="flex max-w-6xl mx-auto justify-between items-center mb-6">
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
    <div className="relative h-full flex flex-row items-center gap-3.5 sm:gap-7 bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-3 sm:p-5 hover:shadow-lg transition-all duration-300 overflow-hidden">

        {/* Left: Product Image */}
        <div className="relative w-28 h-36 xs:w-32 xs:h-40 sm:w-52 md:w-60 sm:h-64 shrink-0 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100">
            <img
                src={product.photo}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
            />
        </div>

        {/* Right: Product Info */}
        <div className="flex-1 min-w-0 h-full flex flex-col justify-between py-0.5 sm:py-2 pr-0.5 sm:pr-2 space-y-2 sm:space-y-4">

            {/* Top Row: New Pill */}
            <div className="flex justify-start">
                <span className="inline-flex items-center gap-1 bg-[#ff7700] text-white text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3.5 py-0.5 sm:py-1.5 rounded-full shadow-2xs">
                    <span>New</span>
                </span>
            </div>

            {/* Middle Content */}
            <div className="space-y-1.5 sm:space-y-2.5">
                <h2 className="font-semibold text-sm sm:text-2xl text-slate-900 line-clamp-2 leading-snug">
                    {product.name}
                </h2>

                {variants.length > 0 ? (
                    <>
                        {/* Price Range */}
                        <div>
                            <span className="text-base sm:text-xl font-bold text-black tracking-tight">
                                {lowestPrice === highestPrice
                                    ? `৳${lowestPrice.toLocaleString("en-BD")}`
                                    : `৳${lowestPrice.toLocaleString("en-BD")} - ৳${highestPrice.toLocaleString("en-BD")}`}
                            </span>
                        </div>

                        {/* Discount and Options */}
                        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                            {hasDiscount && (
                                <span className="text-[10px] sm:text-xs font-bold text-red-600 bg-red-50 border border-red-100 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                                    Up to {maxDiscount}% OFF
                                </span>
                            )}

                            <span className="text-[10px] sm:text-xs font-medium text-slate-600 bg-slate-100/90 border border-slate-200/60 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                                {variants.length} {variants.length === 1 ? "Option" : "Options"}
                            </span>
                        </div>
                    </>
                ) : (
                    <p className="text-xs sm:text-sm text-slate-400">
                        Price unavailable
                    </p>
                )}
            </div>

            {/* Bottom Action: Reference Pill Button */}
            {variants.length > 0 && (
                <div className="pt-1 flex justify-end">
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 sm:gap-3 pl-3.5 sm:pl-5 pr-1.5 sm:pr-2 py-1.5 sm:py-2 bg-[#88c54e] hover:bg-[#469808] text-white text-xs sm:text-sm font-semibold rounded-full shadow-xs transition-colors duration-200 cursor-pointer"
                    >
                        <span>Select amount</span>
                        <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#469808] flex items-center justify-center shrink-0">
                            <HiArrowUpRight className="text-xs sm:text-sm stroke-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                    </button>
                </div>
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
