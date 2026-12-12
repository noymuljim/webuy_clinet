
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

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

            const popularProducts = res.data.filter(
                (product) => product.categories?.includes("Popular")
            );

            return popularProducts;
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
            <div className="flex justify-center mb-8">
                <h1 className="text-2xl font-bold">Popular Products</h1>
            </div>

            {products.length === 0 ? (
                <p className="text-center text-gray-500">
                    No popular products available.
                </p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {products.map((product) => (
                        <div
                            key={product._id}
                            className="border border-gray-200 rounded-xl p-3 hover:shadow-lg transition"
                        >
                            <img
                                src={product.photo}
                                alt={product.name}
                                className="w-full h-40 object-cover rounded-lg"
                            />

                            <div className="mt-3">
                                <h2 className="font-semibold text-gray-800">
                                    {product.name}
                                </h2>

                                <p className="text-green-600 font-bold mt-2">
                                    ৳{product.price}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Popular;
