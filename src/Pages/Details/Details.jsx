import { NavLink, useParams } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Components/Loading";


const Details = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();

    const {
        data: product = {},
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["productDetails", id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/products/${id}`);
            return res.data;
        },
        enabled: !!id,
    });

    if (isLoading) {
        return (
           <Loading></Loading>
        );
    }

    if (isError) {
        return (
            <p className="text-center py-20 text-red-500">
                Failed to load product details.
            </p>
        );
    }

    if (!product?._id) {
        return (
            <p className="text-center py-20 text-gray-500">
                Product not found.
            </p>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">

            <NavLink
                to="/"
                className="text-sm text-green-600 hover:underline mb-6 inline-block"
            >
                ← Back to Home
            </NavLink>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

                {/* Product Image */}
                <div className="bg-gray-50 rounded-2xl p-5">
                    <img
                        src={product.photo}
                        alt={product.name}
                        className="w-full h-80 md:h-[450px] object-contain rounded-xl"
                    />
                </div>

                {/* Product Information */}
                <div className="space-y-5">

                    <h1 className="text-3xl font-bold text-gray-800">
                        {product.name}
                    </h1>

                    <p className="text-3xl font-bold text-green-600">
                        ৳{product.price}
                    </p>

                    {product.categories?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {product.categories.map((category, index) => (
                                <span
                                    key={index}
                                    className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                                >
                                    {category}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="divider"></div>

                    <div>
                        <h2 className="font-semibold text-lg mb-2">
                            Product Description
                        </h2>

                        <p className="text-gray-600 leading-relaxed">
                            {product.description || "No description available."}
                        </p>
                    </div>

                    {/* Additional Information */}
                 

                    {/* Action Button */}
                    <button className="btn bg-[#197838] hover:bg-green-800 text-white border-none w-full mt-4">
                        Add to Cart
                    </button>

                </div>
            </div>
        </div>
    );
};

export default Details;
