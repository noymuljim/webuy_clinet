
import { NavLink } from "react-router";

const CardItem = ({ product }) => {
    const variants = (product.variants || []).filter(
        (variant) => Number(variant.price) > 0
    );

    const prices = variants.map((variant) => Number(variant.price));

    const lowestPrice = prices.length ? Math.min(...prices) : 0;
    const highestPrice = prices.length ? Math.max(...prices) : 0;

    const discounts = variants
        .filter(
            (variant) => Number(variant.oldPrice) > Number(variant.price)
        )
        .map((variant) =>
            Math.round(
                ((Number(variant.oldPrice) - Number(variant.price)) /
                    Number(variant.oldPrice)) *
                    100
            )
        );

    const maxDiscount = discounts.length ? Math.max(...discounts) : 0;

    return (
        <NavLink
            to={`/details/${product._id}`}
            className="block group h-full"
        >
            <div className="h-full border bg-white border-gray-200 rounded-xl p-3 hover:shadow-lg transition">

                <div className="overflow-hidden rounded-lg relative">
                    <img
                        src={product.photo}
                        alt={product.name}
                        className="w-full h-36 md:h-40 object-cover
                        transition-transform duration-300 ease-in-out
                        group-hover:scale-105"
                    />

                    {/* Discount Badge */}
                    {maxDiscount > 0 && (
                        <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-sm">
                            {maxDiscount}% OFF
                        </span>
                    )}
                </div>

                <div className="mt-3 flex flex-col items-center">
                    <h2 className="font-semibold text-sm md:text-base text-gray-800 group-hover:text-[#197838] transition line-clamp-2 min-h-10">
                        {product.name}
                    </h2>

                    <p className="text-green-600 font-bold ">
                        {variants.length > 0
                            ? lowestPrice === highestPrice
                                ? `৳${lowestPrice.toLocaleString("en-BD")}`
                                : `৳${lowestPrice.toLocaleString("en-BD")} - ৳${highestPrice.toLocaleString("en-BD")}`
                            : "Price unavailable"}
                    </p>
                </div>

                <button className="btn w-full mt-2 bg-[#88c54e] hover:bg-[#469808] text-white rounded-3xl">
                    Select amount
                </button>
            </div>
        </NavLink>
    );
};

export default CardItem;
