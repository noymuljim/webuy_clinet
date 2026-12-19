import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const categories = [
    "Special Offer",
    "Combo",
    "Household",
    "Popular",
    "Seeds",
    "Nuts",
    "Dates",
    "Spices",
    "Wholesale",
    "Others",
    "New arrival",
    "Baby care"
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
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: "",
            price: "",
            categories: [],
            photo: null,
        },
    });

    const watchedPhoto = watch("photo");
    const watchedName = watch("name");
    const watchedPrice = watch("price");
    const watchedCategories = watch("categories") || [];

    // Generate instant local preview
    useEffect(() => {
        if (watchedPhoto && watchedPhoto.length > 0) {
            const file = watchedPhoto[0];
            const objectUrl = URL.createObjectURL(file);
            setPreviewUrl(objectUrl);

            return () => URL.revokeObjectURL(objectUrl);
        }
        setPreviewUrl(null);
    }, [watchedPhoto]);

    // Remove selected photo
    const handleClearPhoto = () => {
        setValue("photo", null, {
            shouldValidate: true,
            shouldDirty: true,
        });
        setPreviewUrl(null);
    };

    // Clear selected categories
    const handleClearCategories = () => {
        setValue("categories", [], {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // Add Product
    const handleAdd = (data) => {
        setLoading(true);

        const productImage = data.photo?.[0];
        const formData = new FormData();
        formData.append("file", productImage);
//new
            formData.append("upload_preset", import.meta.env.VITE_cloudinary_preset);

        // const imgBBApiUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`;
    const uploadUrl = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_cloudinary_cloud_name}/image/upload`;

        axios
            .post(uploadUrl, formData)
          .then((imageResponse) => {
    const photoURL = imageResponse.data?.secure_url;

    if (!photoURL) {
        throw new Error("Image upload failed");
    }

    const productData = {
        name: data.name.trim(),
        price: Number(data.price),
        categories: data.categories,
        photo: photoURL,
    };

    return axiosSecure.post("/product", productData);
})
            .then((res) => {
                if (res?.data?.insertedId) {
                    Swal.fire({
                        icon: "success",
                        title: "Product Added!",
                        text: "Product added successfully.",
                        showConfirmButton: false,
                        timer: 2500,
                    });

                    reset();
                    setPreviewUrl(null);
                }
            })
            .catch((error) => {
               console.error("full error:", error);
console.error("status:", error.response?.status, "data:", error.response?.data);
                Swal.fire({
                    icon: "error",
                    title: "Upload Failed!",
                    text: "Something went wrong. Please try again.",
                });
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <section className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50/80 py-8 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-5xl mx-auto">
                {/* Page Header */}
                <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#197838] bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full mb-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#3DA25E]" />
                            Merchant Inventory
                        </span>

                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                            Add Grocery Product
                        </h1>

                        <p className="text-sm text-slate-500 mt-1">
                            Create a new listing, assign matching store sections, and preview your product card.
                        </p>
                    </div>
                </div>

                {/* Main Form */}
                <form
                    onSubmit={handleSubmit(handleAdd)}
                    className="bg-white border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
                        {/* Left Column: Product Details & Categories */}
                        <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                            {/* Name & Price */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {/* Product Name */}
                                <div className="sm:col-span-2">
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
                                        placeholder="e.g. Premium Medjool Dates 500g"
                                        className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-slate-50/40 focus:bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#3DA25E] focus:ring-4 focus:ring-[#3DA25E]/10 transition"
                                    />

                                    {errors.name && (
                                        <p className="text-red-500 text-xs mt-1.5 font-medium">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>

                                {/* Product Price */}
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                        Price (BDT)
                                    </label>

                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-sm font-bold text-slate-400 pointer-events-none">
                                            ৳
                                        </span>

                                        <input
                                            type="number"
                                            step="any"
                                            {...register("price", {
                                                required: "Price is required",
                                                min: {
                                                    value: 1,
                                                    message: "Price must be greater than 0",
                                                },
                                                valueAsNumber: true,
                                            })}
                                            placeholder="0.00"
                                            className="w-full pl-8 pr-3.5 py-2.5 text-sm text-slate-800 bg-slate-50/40 focus:bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#3DA25E] focus:ring-4 focus:ring-[#3DA25E]/10 transition"
                                        />
                                    </div>

                                    {errors.price && (
                                        <p className="text-red-500 text-xs mt-1.5 font-medium">
                                            {errors.price.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Product Categories */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                                            Product Categories
                                        </label>
                                        <span className="text-[11px] text-slate-400">
                                            Select one or more shelves where this item appears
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

                        {/* Right Column: Image Upload & Live Card Summary */}
                        <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-50/60 flex flex-col justify-between">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Product Photo & Preview
                                    </label>
                                    <span className="text-[11px] text-slate-400">Max 5 MB</span>
                                </div>

                                {/* Preview Box */}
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
                                                    files?.[0]?.size <= 5 * 1024 * 1024 ||
                                                    "Image must be smaller than 5 MB",
                                            },
                                        })}
                                        className="w-full text-xs text-slate-600 border border-slate-300 rounded-xl cursor-pointer bg-white
                                        file:mr-3 file:py-2.5 file:px-4 file:border-0 file:text-xs file:font-semibold
                                        file:bg-emerald-50 file:text-[#197838] hover:file:bg-emerald-100 transition"
                                    />

                                    {errors.photo && (
                                        <p className="text-red-500 text-xs mt-1.5 font-medium">
                                            {errors.photo.message}
                                        </p>
                                    )}
                                </div>

                                {/* Live Listing Snapshot */}
                                <div className="rounded-xl bg-white border border-slate-200/80 p-3.5">
                                    <div className="flex items-start justify-between gap-3">
                                        <p className="text-sm font-semibold text-slate-800 line-clamp-1">
                                            {watchedName?.trim() || "Untitled Grocery Item"}
                                        </p>
                                        <span className="text-sm font-bold text-[#197838] shrink-0">
                                            ৳{watchedPrice ? Number(watchedPrice).toLocaleString() : "0"}
                                        </span>
                                    </div>

                                    <div className="mt-2 flex flex-wrap gap-1.5">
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
