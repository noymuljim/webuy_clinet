
import { useEffect, useState } from "react";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { useForm, useFieldArray } from "react-hook-form";
import axios from "axios";
import Swal from "sweetalert2";
import { FaPlus, FaTrash } from "react-icons/fa";

const categories = [
    "Special Offer",
    "Combo",
    "Household",
    "Popular",
    "Oil",
    "Seeds",
    "Honey",
    "Nuts",
    "Dates",
    "Spices",
    "Wholesale",
    "Others",
    "New arrival",
    "Baby care",
    "All product",
];

const AddProduct = () => {
    const [loading, setLoading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);

    const axiosSecure = useAxiosSecure();

    const {
        register,
        handleSubmit,
        reset,
        watch,
        setValue,
        control,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: "",
            categories: ["All product"],
            photo: null,
            variants: [
                {
                    label: "",
                    price: "",
                    oldPrice: "",
                },
            ],
        },
    });

    // Dynamic pricing variants
    const { fields, append, remove } = useFieldArray({
        control,
        name: "variants",
    });

    const watchedPhoto = watch("photo");
    const watchedName = watch("name");
    const watchedCategories = watch("categories") || [];
    const watchedVariants = watch("variants") || [];

    // Image preview
    useEffect(() => {
        if (watchedPhoto && watchedPhoto.length > 0) {
            const file = watchedPhoto[0];
            const objectUrl = URL.createObjectURL(file);

            setPreviewUrl(objectUrl);

            return () => URL.revokeObjectURL(objectUrl);
        }

        setPreviewUrl(null);
    }, [watchedPhoto]);

    // Add new pricing option
    const handleAddVariant = () => {
        append({
            label: "",
            price: "",
            oldPrice: "",
        });
    };

    // Remove pricing option
    const handleRemoveVariant = (index) => {
        if (fields.length === 1) {
            Swal.fire({
                icon: "warning",
                title: "At least one option required",
                text: "A product must have at least one pricing option.",
            });
            return;
        }

        remove(index);
    };

    // Remove selected photo
    const handleClearPhoto = () => {
        setValue("photo", null, {
            shouldValidate: true,
            shouldDirty: true,
        });

        setPreviewUrl(null);
    };

    // Clear categories
    const handleClearCategories = () => {
        setValue("categories", [], {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // Submit product
    const handleAdd = async (data) => {
        setLoading(true);

        try {
            const productImage = data.photo?.[0];

            if (!productImage) {
                throw new Error("Please select a product image.");
            }

            // Validate and prepare variants
            const variants = data.variants.map((variant, index) => {
                const label = variant.label?.trim();
                const price = Number(variant.price);

                const oldPrice =
                    variant.oldPrice === "" ||
                    variant.oldPrice === null ||
                    variant.oldPrice === undefined
                        ? null
                        : Number(variant.oldPrice);

                if (!label) {
                    throw new Error(
                        `Please enter a name for pricing option ${index + 1}.`
                    );
                }

                if (!Number.isFinite(price) || price <= 0) {
                    throw new Error(
                        `Enter a valid selling price for ${label}.`
                    );
                }

                if (
                    oldPrice !== null &&
                    (!Number.isFinite(oldPrice) || oldPrice <= price)
                ) {
                    throw new Error(
                        `Original price for ${label} must be greater than its selling price.`
                    );
                }

                return {
                    label,
                    price,
                    oldPrice,
                };
            });

            if (variants.length === 0) {
                throw new Error("Please add at least one pricing option.");
            }

            // Upload image to Cloudinary
            const formData = new FormData();

            formData.append("file", productImage);
            formData.append(
                "upload_preset",
                import.meta.env.VITE_cloudinary_preset
            );

            const uploadUrl = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_cloudinary_cloud_name}/image/upload`;

            const imageResponse = await axios.post(
                uploadUrl,
                formData
            );

            const photoURL = imageResponse.data?.secure_url;

            if (!photoURL) {
                throw new Error("Image upload failed.");
            }

            // Prepare product data
            const productData = {
                name: data.name.trim(),
                photo: photoURL,
                categories: data.categories,
                variants,
            };

            // Save product to database
            const response = await axiosSecure.post(
                "/product",
                productData
            );

            if (response?.data?.insertedId) {
                Swal.fire({
                    icon: "success",
                    title: "Product Added!",
                    text: "Product added successfully.",
                    showConfirmButton: false,
                    timer: 2500,
                });

                // Reset form with All product selected
                reset({
                    name: "",
                    categories: ["All product"],
                    photo: null,
                    variants: [
                        {
                            label: "",
                            price: "",
                            oldPrice: "",
                        },
                    ],
                });

                setPreviewUrl(null);
            }
        } catch (error) {
            console.error("Product upload error:", error);
            console.error(
                "Server response:",
                error.response?.data
            );

            Swal.fire({
                icon: "error",
                title: "Upload Failed!",
                text:
                    error.response?.data?.message ||
                    error.message ||
                    "Something went wrong. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    // Calculate discount percentage for preview
    const getDiscount = (price, oldPrice) => {
        const current = Number(price);
        const original = Number(oldPrice);

        if (!current || !original || original <= current) {
            return null;
        }

        return Math.round(
            ((original - current) / original) * 100
        );
    };

    return (
        <section className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50/80 py-8 px-4 sm:px-6 lg:px-8 font-sans">

            <div className="max-w-5xl mx-auto">

                {/* Page Header */}
                <div className="mb-6">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                        Add Grocery Product
                    </h1>

                    <p className="text-sm text-slate-500 mt-1">
                        Add your product, create pricing options, and select categories.
                    </p>
                </div>

                {/* Main Form */}
                <form
                    onSubmit={handleSubmit(handleAdd)}
                    className="bg-white border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">

                        {/* Left Column */}
                        <div className="lg:col-span-7 p-6 sm:p-8 space-y-7">

                            {/* Product Name */}
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                    Product Name
                                </label>

                                <input
                                    type="text"
                                    {...register("name", {
                                        required: "Product name is required",
                                        validate: (value) =>
                                            value.trim().length > 0 ||
                                            "Product name cannot be empty",
                                    })}
                                    placeholder="e.g. Premium Chia Seeds"
                                    className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-slate-50/40 focus:bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#3DA25E] focus:ring-4 focus:ring-[#3DA25E]/10 transition"
                                />

                                {errors.name && (
                                    <p className="text-red-500 text-xs mt-1.5 font-medium">
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>

                            {/* Pricing Options */}
                            <div>
                                <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                                            Product Pricing Options
                                        </label>

                                        <p className="text-[11px] text-slate-400 mt-1">
                                            Set each option's price manually.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleAddVariant}
                                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-[#197838] border border-emerald-200 rounded-lg text-xs font-bold transition cursor-pointer"
                                    >
                                        <FaPlus className="text-[10px]" />
                                        Add Variant
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {fields.map((field, index) => {
                                        const variant = watchedVariants[index] || {};
                                        const discount = getDiscount(
                                            variant.price,
                                            variant.oldPrice
                                        );

                                        return (
                                            <div
                                                key={field.id}
                                                className="border border-slate-200 rounded-xl p-4 bg-slate-50/40"
                                            >
                                                <div className="flex items-center justify-between mb-3">
                                                    <span className="text-xs font-bold text-slate-700">
                                                        Option {index + 1}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleRemoveVariant(index)
                                                        }
                                                        className="inline-flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 font-semibold cursor-pointer"
                                                    >
                                                        <FaTrash className="text-[10px]" />
                                                        Remove
                                                    </button>
                                                </div>

                                                <div className="space-y-3">
                                                    {/* Option Name */}
                                                    <div>
                                                        <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
                                                            Option Name / Size
                                                        </label>

                                                        <input
                                                            type="text"
                                                            {...register(
                                                                `variants.${index}.label`,
                                                                {
                                                                    required: "Option name is required",
                                                                    validate: (value) =>
                                                                        value.trim().length > 0 ||
                                                                        "Option name cannot be empty",
                                                                }
                                                            )}
                                                            placeholder="e.g. 100g, 500g, 1kg, 6 pieces"
                                                            className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#3DA25E] focus:ring-2 focus:ring-[#3DA25E]/10"
                                                        />

                                                        {errors.variants?.[index]?.label && (
                                                            <p className="text-red-500 text-[11px] mt-1">
                                                                {errors.variants[index].label.message}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                        {/* Selling Price */}
                                                        <div>
                                                            <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
                                                                Selling Price (৳)
                                                            </label>

                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                min="0.01"
                                                                {...register(
                                                                    `variants.${index}.price`,
                                                                    {
                                                                        required: "Selling price is required",
                                                                        valueAsNumber: true,
                                                                        min: {
                                                                            value: 0.01,
                                                                            message: "Price must be greater than 0",
                                                                        },
                                                                    }
                                                                )}
                                                                placeholder="e.g. 60"
                                                                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#3DA25E] focus:ring-2 focus:ring-[#3DA25E]/10"
                                                            />

                                                            {errors.variants?.[index]?.price && (
                                                                <p className="text-red-500 text-[11px] mt-1">
                                                                    {errors.variants[index].price.message}
                                                                </p>
                                                            )}
                                                        </div>

                                                        {/* Original Price */}
                                                        <div>
                                                            <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
                                                                Original Price (৳)
                                                                <span className="font-normal text-slate-400 ml-1">
                                                                    Optional
                                                                </span>
                                                            </label>

                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                min="0"
                                                                {...register(
                                                                    `variants.${index}.oldPrice`,
                                                                    {
                                                                        validate: (value) => {
                                                                            if (value === "" || value === undefined) {
                                                                                return true;
                                                                            }

                                                                            const oldPrice = Number(value);
                                                                            const price = Number(
                                                                                watch(`variants.${index}.price`)
                                                                            );

                                                                            if (!Number.isFinite(oldPrice) || oldPrice <= 0) {
                                                                                return "Enter a valid original price";
                                                                            }

                                                                            if (oldPrice <= price) {
                                                                                return "Must be greater than selling price";
                                                                            }

                                                                            return true;
                                                                        },
                                                                    }
                                                                )}
                                                                placeholder="e.g. 70"
                                                                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#3DA25E] focus:ring-2 focus:ring-[#3DA25E]/10"
                                                            />

                                                            {errors.variants?.[index]?.oldPrice && (
                                                                <p className="text-red-500 text-[11px] mt-1">
                                                                    {errors.variants[index].oldPrice.message}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Discount Preview */}
                                                    {discount && (
                                                        <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">
                                                            <span className="font-bold">
                                                                {discount}% OFF
                                                            </span>

                                                            <span>
                                                                Customer saves ৳
                                                                {(
                                                                    Number(variant.oldPrice) -
                                                                    Number(variant.price)
                                                                ).toLocaleString("en-BD")}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <p className="text-[11px] text-slate-400 mt-3">
                                    Example: 100g, 250g, 500g, 1kg, 1 piece, 6 pieces, or any option you want.
                                </p>
                            </div>

                            {/* Product Categories */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                                            Product Categories
                                        </label>

                                        <span className="text-[11px] text-slate-400">
                                            Select one or more categories
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2.5">
                                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                            {watchedCategories.length} selected
                                        </span>

                                        {watchedCategories.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={handleClearCategories}
                                                className="text-xs font-semibold text-slate-500 hover:text-red-600 transition cursor-pointer"
                                            >
                                                Clear
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                    {categories.map((category) => (
                                        <label
                                            key={category}
                                            className="group flex items-center gap-2.5 px-3.5 py-2.5 border border-slate-200 rounded-xl cursor-pointer bg-white hover:border-[#3DA25E]/60 hover:bg-emerald-50/20 has-[:checked]:border-[#3DA25E] has-[:checked]:bg-emerald-50/70 transition-all"
                                        >
                                            <input
                                                type="checkbox"
                                                value={category}
                                                {...register("categories", {
                                                    validate: (value) =>
                                                        value?.length > 0 ||
                                                        "Please select at least one category",
                                                })}
                                                className="checkbox checkbox-success checkbox-xs shrink-0 rounded"
                                            />

                                            <span className="text-xs sm:text-sm font-medium text-slate-700 group-has-[:checked]:text-[#197838] group-has-[:checked]:font-semibold truncate">
                                                {category}
                                            </span>
                                        </label>
                                    ))}
                                </div>

                                {errors.categories && (
                                    <p className="text-red-500 text-xs mt-1.5 font-medium">
                                        {errors.categories.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-50/60 flex flex-col justify-between">
                            <div className="space-y-4">
                                {/* Image Heading */}
                                <div className="flex items-center justify-between">
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Product Photo & Preview
                                    </label>

                                    <span className="text-[11px] text-slate-400">
                                        Max 5 MB
                                    </span>
                                </div>

                                {/* Image Preview */}
                                <div className="relative w-full h-56 rounded-2xl border-2 border-dashed border-slate-300 bg-white flex flex-col items-center justify-center overflow-hidden p-3 transition hover:border-[#3DA25E]/70">
                                    {previewUrl ? (
                                        <>
                                            <img
                                                src={previewUrl}
                                                alt="Selected product preview"
                                                className="w-full h-full object-contain rounded-xl"
                                            />

                                            <button
                                                type="button"
                                                onClick={handleClearPhoto}
                                                className="absolute top-2.5 right-2.5 px-2.5 py-1 text-[11px] font-semibold bg-white/95 text-red-600 border border-slate-200 rounded-lg shadow-xs hover:bg-red-50 transition cursor-pointer"
                                            >
                                                Remove
                                            </button>
                                        </>
                                    ) : (
                                        <div className="text-center px-4">
                                            <div className="w-11 h-11 mx-auto mb-2.5 rounded-full bg-emerald-50 text-[#3DA25E] flex items-center justify-center">
                                                <svg
                                                    className="w-5 h-5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                    />
                                                </svg>
                                            </div>

                                            <p className="text-xs font-semibold text-slate-700">
                                                Upload product photo
                                            </p>

                                            <p className="text-[11px] text-slate-400 mt-1">
                                                PNG, JPG, or WEBP
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* File Input */}
                                <div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        {...register("photo", {
                                            required: "Product photo is required",
                                            validate: {
                                                fileSize: (files) =>
                                                    !files?.[0] ||
                                                    files[0].size <= 5 * 1024 * 1024 ||
                                                    "Image must be smaller than 5 MB",
                                            },
                                        })}
                                        className="w-full text-xs text-slate-600 border border-slate-300 rounded-xl cursor-pointer bg-white file:mr-3 file:py-2.5 file:px-4 file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-[#197838] hover:file:bg-emerald-100 transition"
                                    />

                                    {errors.photo && (
                                        <p className="text-red-500 text-xs mt-1.5 font-medium">
                                            {errors.photo.message}
                                        </p>
                                    )}
                                </div>

                                {/* Live Product Preview */}
                                <div className="rounded-xl bg-white border border-slate-200/80 p-3.5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                                        Product Quantity and price
                                    </p>

                                    <p className="text-sm font-semibold text-slate-800 mb-3">
                                        {watchedName?.trim() || "Untitled Grocery Item"}
                                    </p>

                                    <div className="space-y-2">
                                        {watchedVariants.map((variant, index) => {
                                            const discount = getDiscount(
                                                variant.price,
                                                variant.oldPrice
                                            );

                                            return (
                                                <div
                                                    key={index}
                                                    className="flex justify-between items-center gap-2 text-xs border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                                                >
                                                    <span className="font-medium text-slate-600">
                                                        {variant.label || `Option ${index + 1}`}
                                                    </span>

                                                    <div className="flex items-center gap-2 flex-wrap justify-end">
                                                        <span className="font-bold text-[#197838]">
                                                            ৳{Number(variant.price || 0).toLocaleString("en-BD")}
                                                        </span>

                                                        {Number(variant.oldPrice) > Number(variant.price) &&
                                                            variant.oldPrice !== "" && (
                                                                <>
                                                                    <span className="text-slate-400 line-through">
                                                                        ৳{Number(variant.oldPrice).toLocaleString("en-BD")}
                                                                    </span>

                                                                    {discount && (
                                                                        <span className="text-[10px] font-bold text-red-500">
                                                                            {discount}% OFF
                                                                        </span>
                                                                    )}
                                                                </>
                                                            )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="mt-3 flex flex-wrap gap-1.5">
                                        {watchedCategories.length > 0 ? (
                                            watchedCategories.map((cat) => (
                                                <span
                                                    key={cat}
                                                    className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-[#197838] border border-emerald-200/70"
                                                >
                                                    {cat}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-[11px] text-slate-400">
                                                No categories selected yet
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6 mt-6 border-t border-slate-200/70">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3 px-6 bg-[#3DA25E] hover:bg-[#197838] active:scale-[0.99] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <span className="loading loading-spinner loading-xs"></span>
                                            <span>Uploading Product...</span>
                                        </>
                                    ) : (
                                        <span>Publish Product</span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default AddProduct;
