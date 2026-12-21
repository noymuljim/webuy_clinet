import { NavLink, useParams } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import CardItem from "../../Components/CardItem/CardItem";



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

            <h1 className="text-2xl font-bold text-gray-800 mb-8 ">
                {category} /
    <span className="text-sm text-gray-500">Total Items: {products.length}</span>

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
                              <CardItem product={product} />
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryProducts;
