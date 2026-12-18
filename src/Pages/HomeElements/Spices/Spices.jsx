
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
        <div className="max-w-7xl mx-auto px-4 py-10">

            {/* Section Header */}
            <div className="flex justify-between items-center mb-8">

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
            <div className="grid grid-cols-1 md:grid-cols-[2fr_6fr] gap-4">

                {/* Banner */}
                <div>
                    <img
                        className="w-full h-full max-h-[420px] object-cover rounded-2xl"
                        src={spicebanner}
                        alt="Spices banner"
                    />
                </div>

                {/* Products Slider */}
                <div className="min-w-0">

                    {isLoading ? (
                        <p className="text-center py-10">
                            Loading spices products...
                        </p>
                    ) : isError ? (
                        <p className="text-center py-10 text-red-500">
                            Failed to load spices products.
                        </p>
                    ) : products.length === 0 ? (
                        <p className="text-center py-10 text-gray-500">
                            No spice products available.
                        </p>
                    ) : (

                        <Swiper
                            modules={[
                                Autoplay,
                                Pagination,
                                Navigation,
                            ]}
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
                                    spaceBetween: 16,
                                },
                                768: {
                                    slidesPerView: 2,
                                    spaceBetween: 16,
                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 16,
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

                                        <div className="border border-gray-200 rounded-xl p-3 hover:shadow-lg transition h-full">

                                            {/* Product Image */}
                                            <img
                                                src={product.photo}
                                                alt={product.name}
                                                className="w-full h-32 sm:h-40 object-cover rounded-lg"
                                            />

                                            {/* Product Details */}
                                            <div className="mt-3">

                                                <h2 className="font-semibold text-sm sm:text-base text-gray-800 group-hover:text-[#197838] transition line-clamp-2 min-h-10">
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

            </div>

        </div>
    );
};

export default Spices;
