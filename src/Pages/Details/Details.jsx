
import {  NavLink, useNavigate, useParams } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Components/Loading";
import { useCart } from "../../context/CartContext";
import { toast } from "react-toastify";
const Details = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    const { addToCart } = useCart();
    const navigate = useNavigate();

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
        if (!selectedVariant) return;

        addToCart({
            id: `${product._id}-${selectedVariant.label}`,
            productId: product._id,
            name: product.name,
            photo: product.photo,
            label: selectedVariant.label,
            price: unitPrice,
            oldPrice: oldPrice || null,
            quantity,
        });

        setQuantity(1);
        toast.success("Added to cart");

    };
    const handleBuyNow = () => {
        if (!selectedVariant) return;

        navigate("/checkout", {
            state: {
                buyNowItem: {
                    id: `${product._id}-${selectedVariant.label}`,
                    productId: product._id,
                    name: product.name,
                    photo: product.photo,
                    label: selectedVariant.label,
                    price: unitPrice,
                    quantity,
                },
            },
        });
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto  md:mr-[150px] px-4 sm:px-6 py-6 md:py-10">

                <NavLink
                    to="/"
                    className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#197838] mb-7 transition"
                >
                    <span>←</span> Back to Home
                </NavLink>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start">

                    {/* Product Image */}
                    <div className="space-y-3">
                        <div className="bg-[#fafafa] border border-gray-100 rounded-2xl p-5 md:p-8">
                            <img
                                src={product.photo}
                                alt={product.name}
                                className="w-full h-[300px] sm:h-[380px] md:h-[430px] object-contain"
                            />
                        </div>
                    </div>

                    {/* Product Information */}
                    <div className="space-y-2">

                        {/* Name and Category */}
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                                {product.name}
                            </h1>

                        </div>

                        {/* Price */}
                        <div className="flex items-center flex-wrap gap-3">
                            {selectedVariant ? (
                                <>
                                    <span className="text-3xl font-bold text-gray-900">
                                        ৳{unitPrice.toLocaleString("en-BD")}
                                    </span>

                                    {hasDiscount && (
                                        <>
                                            <span className="text-lg text-gray-400 line-through">
                                                ৳{oldPrice.toLocaleString("en-BD")}
                                            </span>

                                            <span className="bg-red-50 text-red-600 text-xs font-semibold px-2.5 py-1 rounded-md">
                                                {discountPercentage}% OFF
                                            </span>
                                        </>
                                    )}
                                </>
                            ) : (
                                <p className="text-gray-500">Price unavailable</p>
                            )}
                        </div>

                        <div className="border-t border-gray-100" />

                        {/* Variant Selection */}

                        {variants.length > 0 && (
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        Choose amount
                                    </h2>
                                    <span className="rounded-full bg-slate-100 px-2.5 text-[11px] font-medium text-slate-600">
                                        {variants.length} {variants.length === 1 ? "option" : "options"}
                                    </span>
                                </div>

                                <div
                                    role="radiogroup"
                                    aria-label="Product amount options"
                                    className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                                >
                                    {variants.map((variant, index) => {
                                        const isSelected = selectedVariantIndex === index;
                                        const variantPrice = Number(variant.price || 0);
                                        const variantOldPrice = Number(variant.oldPrice || 0);
                                        const variantHasDiscount =
                                            variantOldPrice > variantPrice && variantPrice > 0;
                                        const discountPercent = variantHasDiscount
                                            ? Math.round(((variantOldPrice - variantPrice) / variantOldPrice) * 100)
                                            : 0;

                                        return (
                                            <button
                                                key={index}
                                                type="button"
                                                role="radio"
                                                aria-checked={isSelected}
                                                onClick={() => setSelectedVariantIndex(index)}
                                                className={`group relative flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all active:scale-[0.99] ${isSelected
                                                    ? "border-[#197838]   shadow-[0_6px_20px_-10px_rgba(25,120,56,0.45)] ring-1 ring-[#197838]/25"
                                                    : "border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                                                    }`}
                                            >
                                                <div className="flex min-w-0 items-center gap-3">
                                                    <span
                                                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${isSelected
                                                            ? "border-[#197838] bg-[#197838]"
                                                            : "border-slate-300 bg-white group-hover:border-slate-400"
                                                            }`}
                                                    >
                                                        {isSelected && (
                                                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                                        )}
                                                    </span>

                                                    <div className="min-w-0">
                                                        <div className="flex items-center gap-2">
                                                            <span
                                                                className={`truncate text-sm font-semibold ${isSelected ? "text-[#14632e]" : "text-slate-800"
                                                                    }`}
                                                            >
                                                                {variant.label}
                                                            </span>

                                                            {variantHasDiscount && (
                                                                <span className="shrink-0 rounded-md bg-emerald-600/10 px-1.5 py-0.5 text-[10px] font-bold text-[#197838]">
                                                                    -{discountPercent}%
                                                                </span>
                                                            )}
                                                        </div>

                                                    </div>
                                                </div>

                                                <div className="shrink-0 text-right">
                                                    <span className="block text-sm font-bold text-slate-900">
                                                        ৳{variantPrice.toLocaleString("en-BD")}
                                                    </span>
                                                    {variantHasDiscount && (
                                                        <span className="block text-[11px] text-red-500 line-through">
                                                            ৳{variantOldPrice.toLocaleString("en-BD")}
                                                        </span>
                                                    )}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}


                        <div className="border-t border-gray-100" />

                        {/* Quantity */}
                        <div>
                            <h2 className="text-sm font-semibold text-gray-800 mb-3">
                                Quantity
                            </h2>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity(prev => Math.max(1, prev - 1))
                                        }
                                        className="w-10 h-10 text-lg text-gray-600 hover:bg-gray-50"
                                    >
                                        −
                                    </button>

                                    <span className="w-10 text-center font-semibold text-sm">
                                        {quantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => setQuantity(prev => prev + 1)}
                                        className="w-10 h-10 text-lg text-gray-600 hover:bg-gray-50"
                                    >
                                        +
                                    </button>
                                </div>

                                <span className="text-xs text-gray-400">
                                    {selectedVariant?.label || ""}
                                </span>
                            </div>
                        </div>

                        {/* Total */}
                        <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-500">Total Price</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">
                                    ৳{totalPrice.toLocaleString("en-BD")}
                                </p>
                            </div>


                            <span className="text-xs text-gray-500">
                                {quantity} × ৳{unitPrice.toLocaleString("en-BD")}
                            </span>

                        </div>
                        <h1 className="badge">বিস্তারিত জানতে আমাদের WhatsApp অথবা Facebook পেজে যোগাযোগ করুন।</h1>


                        {/* Add to Cart */}
                        <div className="flex gap-3">
                            <button
                                onClick={handleAddToCart}
                                disabled={!selectedVariant}
                                className="w-full h-12 rounded-full bg-[#469808] hover:bg-black text-white font-semibold text-sm transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                                Add to Cart
                            </button>
                            <button
                                type="button"
                                onClick={handleBuyNow}
                                disabled={!selectedVariant}
                                className="w-full h-12 rounded-full bg-[#e9720a] hover:bg-black text-white font-semibold text-sm transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                                Buy now
                            </button>

                        </div>



                    </div>
                </div>

            </div>
        </div>
    );

};

export default Details;
