
import { NavLink, useParams } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Components/Loading";

const Details = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();

    const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);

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
        return <Loading />;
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

    const variants = Array.isArray(product.variants)
        ? product.variants
        : [];

    const selectedVariant = variants[selectedVariantIndex];

    const unitPrice = Number(selectedVariant?.price || 0);
    const oldPrice = Number(selectedVariant?.oldPrice || 0);

    const totalPrice = unitPrice * quantity;

    const hasDiscount =
        oldPrice > unitPrice && unitPrice > 0;

    const discountPercentage = hasDiscount
        ? Math.round(((oldPrice - unitPrice) / oldPrice) * 100)
        : 0;

    const handleAddToCart = () => {
        if (!selectedVariant) {
            return;
        }

        const cartItem = {
            productId: product._id,
            name: product.name,
            photo: product.photo,
            variant: {
                label: selectedVariant.label,
                price: unitPrice,
                oldPrice: oldPrice || null,
            },
            quantity,
            totalPrice,
        };

        console.log("Cart Item:", cartItem);

        // Connect your cart functionality here.
    };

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

                    {/* Price */}
                    <div>
                        {selectedVariant ? (
                            <div className="flex flex-wrap items-center gap-3">
                                <p className="text-3xl font-bold text-green-600">
                                    ৳{unitPrice.toFixed(2)}
                                </p>

                                {hasDiscount && (
                                    <>
                                        <p className="text-lg text-gray-400 line-through">
                                            ৳{oldPrice.toFixed(2)}
                                        </p>

                                        <span className="bg-red-100 text-red-600 px-2 py-1 rounded-md text-sm font-semibold">
                                            {discountPercentage}% OFF
                                        </span>
                                    </>
                                )}
                            </div>
                        ) : (
                            <p className="text-gray-500">
                                Price unavailable
                            </p>
                        )}

                        {selectedVariant?.label && (
                            <p className="text-sm text-gray-500 mt-1">
                                Price for {selectedVariant.label}
                            </p>
                        )}
                    </div>

                    {/* Categories */}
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

                    {/* Variant Selection */}
                    {variants.length > 0 && (
                        <div>
                            <h2 className="font-semibold text-lg mb-3">
                                Select Option
                            </h2>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {variants.map((variant, index) => {
                                    const variantPrice = Number(
                                        variant.price || 0
                                    );

                                    const variantOldPrice = Number(
                                        variant.oldPrice || 0
                                    );

                                    const variantHasDiscount =
                                        variantOldPrice > variantPrice &&
                                        variantPrice > 0;

                                    return (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() =>
                                                setSelectedVariantIndex(index)
                                            }
                                            className={`p-3 rounded-xl border text-sm transition ${
                                                selectedVariantIndex === index
                                                    ? "bg-[#197838] text-white border-[#197838]"
                                                    : "bg-white text-gray-700 border-gray-300 hover:border-[#197838]"
                                            }`}
                                        >
                                            <span className="block font-semibold">
                                                {variant.label}
                                            </span>

                                            <span className="block mt-1 font-bold">
                                                ৳{variantPrice.toFixed(2)}
                                            </span>

                                            {variantHasDiscount && (
                                                <span
                                                    className={`block text-xs mt-1 ${
                                                        selectedVariantIndex === index
                                                            ? "text-green-100"
                                                            : "text-gray-400 line-through"
                                                    }`}
                                                >
                                                    ৳{variantOldPrice.toFixed(2)}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="divider"></div>

                    {/* Quantity */}
                    <div>
                        <h2 className="font-semibold text-lg mb-3">
                            Quantity
                        </h2>

                        <div className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={() =>
                                    setQuantity((prev) =>
                                        Math.max(1, prev - 1)
                                    )
                                }
                                className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-100 text-xl"
                            >
                                −
                            </button>

                            <span className="font-semibold text-lg min-w-6 text-center">
                                {quantity}
                            </span>

                            <button
                                type="button"
                                onClick={() =>
                                    setQuantity((prev) => prev + 1)
                                }
                                className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-100 text-xl"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* Price Summary */}
                    <div className="bg-green-50 rounded-xl p-4 space-y-2">

                        {selectedVariant && (
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Selected Option</span>
                                <span className="font-semibold">
                                    {selectedVariant.label}
                                </span>
                            </div>
                        )}

                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Unit Price</span>
                            <span className="font-semibold">
                                ৳{unitPrice.toFixed(2)}
                            </span>
                        </div>

                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Quantity</span>
                            <span className="font-semibold">
                                {quantity}
                            </span>
                        </div>

                        <div className="divider my-1"></div>

                        <div className="flex justify-between items-center">
                            <span className="font-semibold text-gray-700">
                                Total Price
                            </span>

                            <span className="text-2xl font-bold text-[#197838]">
                                ৳{totalPrice.toFixed(2)}
                            </span>
                        </div>
                    </div>

                    {/* Product Description */}
                    <div>
                        <h2 className="font-semibold text-lg mb-2">
                            Product Description
                        </h2>

                        <p className="text-gray-600 leading-relaxed">
                            {product.description ||
                                "No description available."}
                        </p>
                    </div>

                    {/* Add to Cart */}
                    <button
                        onClick={handleAddToCart}
                        disabled={!selectedVariant}
                        className="btn bg-[#197838] hover:bg-green-800 text-white border-none w-full mt-4 disabled:bg-gray-400"
                    >
                        Add to Cart - ৳{totalPrice.toFixed(2)}
                    </button>
                </div>
             
            </div>
         
        </div>
    );
};

export default Details;
