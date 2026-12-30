import { useRef, useState, useEffect } from "react";
import { useQuery, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { useFieldArray, useForm } from "react-hook-form";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Loading from "../../../Components/Loading";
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

const emptyVariant = { label: "", price: "", oldPrice: "" };

const ManageProduct = () => {
    const productModalRef = useRef();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [updating, setUpdating] = useState(false);

    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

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
            categories: [],
            variants: [{ ...emptyVariant }],
        },
    });

    // Dynamic pricing variants
    const { fields, append, remove } = useFieldArray({
        control,
        name: "variants",
    });

    const watchedCategories = watch("categories") || [];
    const watchedVariants = watch("variants") || [];

    // Wait until typing stops before searching
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(searchQuery.trim()), 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Fetch all products
    const {
        data: allProducts = [],
        isLoading,
        isError,
        refetch,
    } = useQuery({
        queryKey: ["allProducts"],
        queryFn: async () => {
            const result = await axiosSecure.get("/products");
            return result.data;
        },
    });

    // Search on server (Bangla, keywords, Banglish)
    const { data: searchResults } = useQuery({
        queryKey: ["allProducts", "search", debouncedSearch],
        enabled: !!debouncedSearch,
        placeholderData: keepPreviousData,
        queryFn: async () => {
            const res = await axiosSecure.get("/products", {
                params: { searchText: debouncedSearch },
            });
            return res.data;
        },
    });

    const filteredProducts = debouncedSearch
        ? searchResults ?? allProducts
        : allProducts;

    // Fetch selected product details
    const {
        data: productDetails,
        isFetching: detailsLoading,
    } = useQuery({
        queryKey: ["product", selectedProduct?._id],
        enabled: !!selectedProduct?._id,
        queryFn: async () => {
            const res = await axiosSecure.get(`/products/${selectedProduct._id}`);
            return res.data;
        },
    });

    // Calculate discount
    const getDiscount = (price, oldPrice) => {
        const current = Number(price);
        const original = Number(oldPrice);

        if (!current || !original || original <= current) {
            return null;
        }

        return Math.round(((original - current) / original) * 100);
    };

    // Open edit modal
    const openProductModal = (product) => {
        setSelectedProduct(product);
        productModalRef.current?.showModal();
    };

    // Load fetched product data into form
    useEffect(() => {
        if (!productDetails?._id) return;

        reset({
            name: productDetails.name || "",
            categories: productDetails.categories || [],
            variants:
                productDetails.variants?.length > 0
                    ? productDetails.variants.map((variant) => ({
                        label: variant.label || "",
                        price: variant.price ?? "",
                        oldPrice: variant.oldPrice ?? "",
                    }))
                    : [{ ...emptyVariant }],
        });
    }, [productDetails, reset]);

    // Add pricing option
    const handleAddVariant = () => {
        append({ ...emptyVariant });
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

    // Delete product
    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then(async (result) => {
            if (!result.isConfirmed) return;

            try {
                const res = await axiosSecure.delete(`/products/${id}`);

                if (res.data.deletedCount > 0) {
                    await queryClient.invalidateQueries({ queryKey: ["allProducts"] });

                    Swal.fire({
                        title: "Deleted!",
                        text: "Product has been deleted.",
                        icon: "success",
                    });
                }
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Delete failed",
                    text: error.response?.data?.message || "Unable to delete product.",
                });
            }
        });
    };

    // Update product
    const handleUpdate = async (data) => {
        setUpdating(true);

        try {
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
                    throw new Error(`Enter a name for option ${index + 1}.`);
                }

                if (!Number.isFinite(price) || price <= 0) {
                    throw new Error(`Enter a valid selling price for ${label}.`);
                }

                if (oldPrice !== null && (!Number.isFinite(oldPrice) || oldPrice <= price)) {
                    throw new Error(
                        `Original price for ${label} must be greater than selling price.`
                    );
                }

                return { label, price, oldPrice };
            });

            if (!variants.length) {
                throw new Error("Please add at least one pricing option.");
            }

            if (!data.categories?.length) {
                throw new Error("Please select at least one category.");
            }

            const updatedData = {
                name: data.name.trim(),
                categories: data.categories,
                variants,
            };

            const res = await axiosSecure.patch(
                `/products/${selectedProduct._id}`,
                updatedData
            );

            if (res.data.modifiedCount > 0 || res.data.matchedCount > 0) {
                await queryClient.invalidateQueries({ queryKey: ["allProducts"] });
                queryClient.removeQueries({ queryKey: ["product", selectedProduct._id] });

                Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Product updated successfully.",
                    timer: 2000,
                    showConfirmButton: false,
                });

                productModalRef.current?.close();
                setSelectedProduct(null);
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Update Failed!",
                text:
                    error.response?.data?.message ||
                    error.message ||
                    "Something went wrong.",
            });
        } finally {
            setUpdating(false);
        }
    };

    // Clear categories
    const handleClearCategories = () => {
        setValue("categories", [], {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // Close modal
    const handleCloseModal = () => {
        productModalRef.current?.close();
        setSelectedProduct(null);
    };

    if (isLoading) {
        return <Loading />;
    }

    if (isError) {
        return (
            <div className="py-12 text-center space-y-3">
                <p className="text-sm text-red-500">Failed to load products.</p>

                <button
                    onClick={() => refetch()}
                    className="px-4 py-1.5 text-xs font-semibold text-white bg-[#3DA25E] rounded-lg"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <section className="min-h-screen rounded-3xl bg-gradient-to-b from-slate-50 via-white to-slate-50/80 py-8 px-4 sm:px-6 font-sans">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                            Manage Products
                        </h1>

                        <p className="text-sm text-slate-500 mt-1">
                            Total products:{" "}
                            <span className="font-semibold text-[#197838]">
                                {allProducts.length}
                            </span>
                        </p>
                    </div>

                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        maxLength={50}
                        placeholder="Search: ধনিয়া / dhonia"
                        className="w-full sm:w-72 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#3DA25E] focus:ring-2 focus:ring-[#3DA25E]/10"
                    />
                </div>

                {/* Product Table */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                    {filteredProducts.length === 0 ? (
                        <div className="py-16 text-center text-sm text-slate-400">
                            No products found.
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">

                                <thead>
                                    <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                        <th className="py-4 pl-5 pr-2">#</th>
                                        <th className="py-4 px-3">Product</th>
                                        <th className="py-4 px-3">Categories</th>
                                        <th className="py-4 px-3">Pricing Options</th>
                                        <th className="py-4 px-5 text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100 text-sm">

                                    {filteredProducts.map((product, i) => (
                                        <tr
                                            key={product._id}
                                            className="hover:bg-emerald-50/25 transition-colors"
                                        >
                                            <td className="py-4 pl-5 pr-2 text-slate-400">
                                                {i + 1}
                                            </td>

                                            {/* Product */}
                                            <td className="py-4 px-3">
                                                <div className="flex items-center gap-3 min-w-48">
                                                    <img
                                                        src={product.photo}
                                                        alt={product.name}
                                                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 bg-slate-100 shrink-0"
                                                        loading="lazy"
                                                    />

                                                    <span className="font-semibold text-slate-800">
                                                        {product.name}
                                                    </span>
                                                </div>
                                            </td>

                                            {/* Categories */}
                                            <td className="py-4 px-3">
                                                <div className="flex flex-wrap gap-1.5 min-w-32">
                                                    {product.categories?.map((cat) => (
                                                        <span
                                                            key={cat}
                                                            className="text-[10px] font-semibold px-2 py-1 rounded-md bg-emerald-50 text-[#197838] border border-emerald-200/70"
                                                        >
                                                            {cat}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>

                                            {/* Variants */}
                                            <td className="py-4 px-3">
                                                <div className="space-y-1.5 min-w-32">
                                                    {product.variants?.map((variant, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center gap-2 text-xs whitespace-nowrap"
                                                        >
                                                            <span className="text-slate-500">
                                                                {variant.label}
                                                            </span>

                                                            <span className="font-bold text-[#197838]">
                                                                ৳{Number(variant.price).toLocaleString("en-BD")}
                                                            </span>

                                                            {Number(variant.oldPrice) > Number(variant.price) && (
                                                                <span className="text-slate-400 line-through">
                                                                    ৳{Number(variant.oldPrice).toLocaleString("en-BD")}
                                                                </span>
                                                            )}
                                                        </div>
                                                    ))}

                                                    {!product.variants?.length && (
                                                        <span className="text-xs text-slate-400">
                                                            No variants
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            {/* Actions */}
                                            <td className="py-4 px-5">
                                                <div className="flex justify-end items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => openProductModal(product)}
                                                        className="px-3 py-1.5 text-xs font-semibold text-[#197838] bg-emerald-50 hover:bg-emerald-100 rounded-lg transition cursor-pointer"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(product._id)}
                                                        className="px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition cursor-pointer"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}

                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Edit Product Modal */}
                <dialog
                    ref={productModalRef}
                    className="modal p-3 sm:p-5"
                    onClose={() => setSelectedProduct(null)}
                >
                    <div className="modal-box w-full max-w-3xl max-h-[90dvh] p-0 rounded-2xl overflow-hidden flex flex-col">

                        {/* Modal Header */}
                        <div className="shrink-0 flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-white z-10">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">
                                    Edit Product
                                </h3>

                                <p className="text-xs text-slate-400 mt-1">
                                    Update product information and pricing.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleCloseModal}
                                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 shrink-0"
                            >
                                ✕
                            </button>
                        </div>

                        {detailsLoading || !productDetails?._id ? (
                            <div className="flex-1 min-h-0 py-16 flex justify-center items-center">
                                <span className="loading loading-spinner loading-md text-[#3DA25E]"></span>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit(handleUpdate)}
                                className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-6"
                            >

                                {/* Product Image and Name */}
                                <div className="flex flex-col sm:flex-row gap-5 items-start">

                                    <img
                                        src={productDetails.photo}
                                        alt={productDetails.name}
                                        className="w-28 h-28 object-cover rounded-xl border border-slate-200 bg-slate-50"
                                    />

                                    <div className="flex-1 w-full">
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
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
                                            className="w-full px-3.5 py-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#3DA25E] focus:ring-2 focus:ring-[#3DA25E]/10"
                                            placeholder="Product name"
                                        />

                                        {errors.name && (
                                            <p className="text-xs text-red-500 mt-1">
                                                {errors.name.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Pricing Options */}
                                <div>
                                    <div className="flex justify-between items-center mb-3 gap-3">
                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                                                Pricing Options
                                            </label>

                                            <p className="text-[11px] text-slate-400 mt-1">
                                                Manage sizes and prices.
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleAddVariant}
                                            className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-white bg-[#88c54e] hover:bg-[#469808] rounded-xl cursor-pointer shrink-0"
                                        >
                                            <FaPlus className="text-[10px]" />
                                            Add Variant
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        {fields.map((field, index) => {
                                            const variant = watchedVariants[index] || {};
                                            const discount = getDiscount(variant.price, variant.oldPrice);

                                            return (
                                                <div
                                                    key={field.id}
                                                    className="p-4 border border-slate-200 rounded-xl bg-slate-50/50"
                                                >
                                                    <div className="flex items-center justify-between mb-3">
                                                        <span className="text-xs font-bold text-slate-700">
                                                            Option {index + 1}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleRemoveVariant(index)}
                                                            className="flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-700 cursor-pointer"
                                                        >
                                                            <FaTrash className="text-[10px]" />
                                                            Remove
                                                        </button>
                                                    </div>

                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                                                        {/* Label */}
                                                        <div>
                                                            <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
                                                                Option Name / Size
                                                            </label>

                                                            <input
                                                                type="text"
                                                                {...register(`variants.${index}.label`, {
                                                                    required: "Option name is required",
                                                                    validate: (value) =>
                                                                        value.trim().length > 0 ||
                                                                        "Option name cannot be empty",
                                                                })}
                                                                placeholder="e.g. 100g"
                                                                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#3DA25E]"
                                                            />

                                                            {errors.variants?.[index]?.label && (
                                                                <p className="text-red-500 text-[10px] mt-1">
                                                                    {errors.variants[index].label.message}
                                                                </p>
                                                            )}
                                                        </div>

                                                        {/* Selling Price */}
                                                        <div>
                                                            <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
                                                                Selling Price (৳)
                                                            </label>

                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                min="0.01"
                                                                {...register(`variants.${index}.price`, {
                                                                    required: "Selling price is required",
                                                                    valueAsNumber: true,
                                                                    min: {
                                                                        value: 0.01,
                                                                        message: "Price must be greater than 0",
                                                                    },
                                                                })}
                                                                placeholder="e.g. 160"
                                                                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#3DA25E]"
                                                            />

                                                            {errors.variants?.[index]?.price && (
                                                                <p className="text-red-500 text-[10px] mt-1">
                                                                    {errors.variants[index].price.message}
                                                                </p>
                                                            )}
                                                        </div>

                                                        {/* Original Price */}
                                                        <div>
                                                            <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
                                                                Original Price
                                                                <span className="text-slate-400 font-normal ml-1">
                                                                    Optional
                                                                </span>
                                                            </label>

                                                            <input
                                                                type="number"
                                                                step="0.01"
                                                                min="0"
                                                                {...register(`variants.${index}.oldPrice`, {
                                                                    validate: (value) => {
                                                                        if (
                                                                            value === "" ||
                                                                            value === null ||
                                                                            value === undefined
                                                                        ) return true;

                                                                        const oldPrice = Number(value);
                                                                        const price = Number(
                                                                            watch(`variants.${index}.price`)
                                                                        );

                                                                        if (!Number.isFinite(oldPrice) || oldPrice <= 0) {
                                                                            return "Enter a valid price";
                                                                        }

                                                                        if (oldPrice <= price) {
                                                                            return "Must exceed selling price";
                                                                        }

                                                                        return true;
                                                                    },
                                                                })}
                                                                placeholder="e.g. 180"
                                                                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#3DA25E]"
                                                            />

                                                            {errors.variants?.[index]?.oldPrice && (
                                                                <p className="text-red-500 text-[10px] mt-1">
                                                                    {errors.variants[index].oldPrice.message}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {discount && (
                                                        <div className="mt-3 flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">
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
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Categories */}
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                                                Product Categories
                                            </label>

                                            <p className="text-[11px] text-slate-400 mt-1">
                                                Select one or more categories.
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                                                {watchedCategories.length} selected
                                            </span>

                                            <button
                                                type="button"
                                                onClick={handleClearCategories}
                                                className="text-xs font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                                            >
                                                Clear
                                            </button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                        {categories.map((cat) => (
                                            <label
                                                key={cat}
                                                className="flex items-center gap-2 px-3 py-2.5 border border-slate-200 rounded-lg cursor-pointer hover:border-[#3DA25E]/60 has-[:checked]:border-[#3DA25E] has-[:checked]:bg-emerald-50/60 transition"
                                            >
                                                <input
                                                    type="checkbox"
                                                    value={cat}
                                                    {...register("categories")}
                                                    className="checkbox checkbox-success checkbox-xs rounded"
                                                />

                                                <span className="text-xs font-medium text-slate-700">
                                                    {cat}
                                                </span>
                                            </label>
                                        ))}
                                    </div>

                                    {errors.categories && (
                                        <p className="text-xs text-red-500 mt-1">
                                            {errors.categories.message}
                                        </p>
                                    )}
                                </div>

                                {/* Update Button - Sticky Footer */}
                                <div className="sticky bottom-[-1.5rem] -mx-5 sm:-mx-6 px-5 sm:px-6 py-4 bg-white border-t border-slate-100">
                                    <button
                                        type="submit"
                                        disabled={updating}
                                        className="w-full py-3 px-6 bg-[#88c54e] hover:bg-[#469808] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        {updating ? (
                                            <>
                                                <span className="loading loading-spinner loading-xs"></span>
                                                Updating Product...
                                            </>
                                        ) : (
                                            "Save Changes"
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Modal Backdrop */}
                    <form method="dialog" className="modal-backdrop">
                        <button aria-label="Close modal">close</button>
                    </form>
                </dialog>
            </div>
        </section>
    );
};

export default ManageProduct;