
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { NavLink } from "react-router";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { FaArrowRight } from "react-icons/fa";

const Popular = () => {
    const axiosSecure = useAxiosSecure();

    const {
        data: products = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["popularProducts"],
        queryFn: async () => {
            const res = await axiosSecure.get("/products");

            return res.data.filter((product) =>
                product.categories?.includes("Popular")
            );
        },
    });

    if (isLoading) {
        return <p className="text-center py-10">Loading popular products...</p>;
    }

    if (isError) {
        return (
            <p className="text-center py-10 text-red-500">
                Failed to load popular products.
            </p>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">

            <div className="flex justify-between items-center mb-8">

                <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-6 rounded-full bg-[#3DA25E]" />
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                       Popular
                    </h1>
                </div>
                <NavLink
                    to="/category/Popular"
                    className="text-sm font-semibold text-[#197838] hover:underline flex items-center gap-2"
                >See All <span><FaArrowRight /></span>
                </NavLink>
            </div>

            {products.length === 0 ? (
                <p className="text-center text-gray-500">
                    No popular products available.
                </p>
            ) :
                (
                    <Swiper
                        modules={[Autoplay, Pagination]}
                        spaceBetween={12}
                        slidesPerView={2}
                        pagination={{
                            clickable: true,
                        }}
                        loop={products.length > 5}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        breakpoints={{
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 16,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 5,
                                spaceBetween: 20,
                            },
                        }}
                        className="popularSwiper pb-12!"
                    >
                        {products.map((product) => (
                            <SwiperSlide key={product._id}>
                                <NavLink
                                    to={`/details/${product._id}`}
                                    className="block group h-full"
                                >
                                    <div className="h-full border border-gray-200 rounded-xl p-3 hover:shadow-lg transition">

                                        <img
                                            src={product.photo}
                                            alt={product.name}
                                            className="w-full h-36 md:h-40 object-cover rounded-lg"
                                        />

                                        <div className="mt-3">
                                            <h2 className="font-semibold text-sm md:text-base text-gray-800 group-hover:text-[#197838] transition line-clamp-2 min-h-10">
                                                {product.name}
                                            </h2>

                                            <p className="text-green-600 font-bold mt-2">
                                                ৳{product.price}
                                            </p>
                                        </div>

                                    </div>
                                </NavLink>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
        </div>
    );
};

export default Popular;
