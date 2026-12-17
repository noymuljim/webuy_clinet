import { NavLink, useParams } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";



const CategoryProducts = () => {
    const { category } = useParams();
    const axiosSecure = useAxiosSecure();

    const {
        data: products = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["categoryProducts", category],
        queryFn: async () => {
            const res = await axiosSecure.get("/products");

            return res.data.filter((product) =>
                product.categories?.includes(category)
            );
        },
        enabled: !!category,
    });

    if (isLoading) {
        return (
            <p className="text-center py-10">
                Loading products...
            </p>
        );
    }

    if (isError) {
        return (
            <p className="text-center py-10 text-red-500">
                Failed to load products.
            </p>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">

            <h1 className="text-2xl font-bold text-gray-800 mb-8">
                {category}
            </h1>

            {products.length === 0 ? (
                <p className="text-center text-gray-500 py-10">
                    No products available in this category.
                </p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {products.map((product) => (
                        <NavLink
                            key={product._id}
                            to={`/details/${product._id}`}
                            className="block group"
                        >
                            <div className="h-full border border-gray-200 rounded-xl p-3 hover:shadow-lg transition">

                                <img
                                    src={product.photo}
                                    alt={product.name}
                                    className="w-full h-40 object-cover rounded-lg"
                                />

                                <div className="mt-3">
                                    <h2 className="font-semibold text-gray-800 group-hover:text-[#197838] transition">
                                        {product.name}
                                    </h2>

                                    <p className="text-green-600 font-bold mt-2">
                                        ৳{product.price}
                                    </p>
                                </div>

                            </div>
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryProducts;
