import { FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router";
import { useQuery } from "@tanstack/react-query";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import spicebanner from "../../../assets/spice.jpeg";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import spicebg from "../../../assets/spicbg.jpeg";
import CardItem from "../../../Components/CardItem/CardItem";

const Spices = () => {
    const axiosSecure = useAxiosSecure();

    const {
        data: products = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["spiceProducts"],
        queryFn: async () => {
            const res = await axiosSecure.get("/products");

            return res.data.filter((product) =>
                product.categories?.includes("Spices")
            );
        },
    });

    return (
        <section className="max-w-7xl mx-auto px-4 py-10 font-sans">
            {/* Section Header */}
            <div className="flex max-w-6xl mx-auto justify-between items-center mb-6">
                <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-6 rounded-full bg-[#3DA25E]" />
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                        Spices
                    </h1>
                </div>

                <NavLink
                    to="/category/Spices"
                    className="text-sm font-semibold text-[#197838] hover:underline flex items-center gap-2"
                >
                    See All
                    <FaArrowRight />
                </NavLink>
            </div>

            {/* Banner + Products */}
            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] lg:grid-cols-[240px_1fr] gap-4 items-stretch">
                {/* Left Banner */}
                <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100 h-52 md:h-auto min-h-[280px]">
                    <img
                        className="w-full h-full object-cover"
                        src={spicebanner}
                        alt="Spices banner"
                    />
                </div>

                {/* Right Products Slider with Background Image */}
                <div className="relative min-w-0 rounded-2xl overflow-hidden border border-amber-900/10 p-5 sm:p-7 flex items-center">
                    <img
                        src={spicebg}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10"></div>
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-r from-amber-950/35 via-amber-900/20 to-amber-950/35"
                    />

                    <div className="relative z-10 w-full min-w-0">
                        {isLoading ? (
                            <p className="text-center py-14 text-white font-medium">
                                Loading spices products...
                            </p>
                        ) : isError ? (
                            <p className="text-center py-14 text-red-200 font-medium">
                                Failed to load spices products.
                            </p>
                        ) : products.length === 0 ? (
                            <p className="text-center py-14 text-white font-medium">
                                No spice products available.
                            </p>
                        ) : (
                            <Swiper
                                modules={[Autoplay, Pagination, Navigation]}
                                spaceBetween={12}
                                slidesPerView={2}
                                slidesPerGroup={1}
                                loop={products.length > 3}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: true,
                                }}
                                pagination={{
                                    clickable: true,
                                }}
                                breakpoints={{
                                    640: {
                                        slidesPerView: 2,
                                        spaceBetween: 14,
                                    },
                                    768: {
                                        slidesPerView: 2,
                                        spaceBetween: 16,
                                    },
                                    1024: {
                                        slidesPerView: 4,
                                        spaceBetween: 16,
                                    },
                                }}
                                className="popularSwiper pb-11!"
                            >
                                {products.map((product) => (
                                    <SwiperSlide key={product._id}>
                                        <NavLink
                                            to={`/details/${product._id}`}
                                            className="block group h-full"
                                        >
                                            <CardItem product={product} />
                                        </NavLink>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Spices;
