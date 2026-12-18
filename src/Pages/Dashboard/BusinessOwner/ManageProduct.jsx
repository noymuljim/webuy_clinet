
import { useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Loading from "../../../Components/Loading";
import Swal from "sweetalert2";

const ManageProduct = () => {
    const productModalRef = useRef();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");

    const axiosSecure = useAxiosSecure();

    // Available categories
    const categories = [
        "Combo",
        "Household Items",
        "Popular",
        "Seeds",
        "Nuts",
        "Dates",
        "Cook",
        "Wholesale",
        "Others",
        "New arrival"
    ];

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

    // Fetch selected product details
    const { data: productDetails = {} } = useQuery({
        queryKey: ["product", selectedProduct?._id],
        enabled: !!selectedProduct?._id,
        queryFn: async () => {
            const res = await axiosSecure.get(
                `/products/${selectedProduct._id}`
            );
            return res.data;
        },
    });

    // Open edit modal
    const openProductModal = (product) => {
        setSelectedProduct(product);
        productModalRef.current?.showModal();
    };

    // Search products
    const filteredProducts = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) return allProducts;

        return allProducts.filter((product) =>
            product.name?.toLowerCase().includes(query)
        );
    }, [allProducts, searchQuery]);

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
        if (result.isConfirmed) {
            const res = await axiosSecure.delete(`/products/${id}`);

            if (res.data.deletedCount > 0) {
                refetch();

                Swal.fire({
                    title: "Deleted!",
                    text: "Product has been deleted.",
                    icon: "success",
                });
            }
        }
    });
};

    // Update product
  const handleUpdate = async (e) => {
    e.preventDefault();

    const form = e.target;

    const updatedData = {
        name: form.name.value,
        price: Number(form.price.value),
        categories: Array.from(
            form.querySelectorAll('input[name="categories"]:checked')
        ).map((input) => input.value),
    };

    const res = await axiosSecure.patch(
        `/products/${selectedProduct._id}`,
        updatedData
    );

    if (res.data.matchedCount > 0) {
        Swal.fire("Updated!", "Product updated successfully.", "success");
        refetch();
        productModalRef.current.close();
        setSelectedProduct(null);
    }
};

    if (isLoading) {
        return <Loading />;
    }

    if (isError) {
        return (
            <div className="py-12 text-center space-y-3">
                <p className="text-sm text-red-500">
                    Failed to load products.
                </p>

                <button
                    type="button"
                    onClick={() => refetch()}
                    className="px-4 py-1.5 text-xs font-semibold text-white bg-[#3DA25E] hover:bg-[#197838] rounded-lg transition cursor-pointer"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <section className="max-w-5xl mx-auto py-6 px-4 sm:px-6 font-sans">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">

                {/* Header & Search */}
                <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">
                            Manage Products
                        </h1>

                        <p className="text-green-500">
                            Total products: {allProducts.length}
                        </p>
                    </div>

                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search product..."
                        className="w-full sm:w-64 px-3.5 py-2 text-sm text-slate-800 bg-slate-50/50 focus:bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#3DA25E] focus:ring-2 focus:ring-[#3DA25E]/15 transition"
                    />
                </div>

                {/* Product List */}
                {filteredProducts.length === 0 ? (
                    <div className="py-12 text-center text-sm text-slate-400">
                        No products found.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                    <th className="py-3 pl-5 pr-2 w-12">
                                        #
                                    </th>

                                    <th className="py-3 px-3">
                                        Product
                                    </th>

                                    <th className="py-3 px-3">
                                        Categories
                                    </th>

                                    <th className="py-3 pl-3 pr-5 text-right">
                                        Price
                                    </th>

                                    <th className="py-3 pl-3 pr-5 text-right">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100 text-sm">
                                {filteredProducts.map((product, i) => (
                                    <tr
                                        key={product._id}
                                        className="hover:bg-emerald-50/25 transition-colors"
                                    >
                                        <td className="py-3.5 pl-5 pr-2 text-slate-400 font-medium">
                                            {i + 1}
                                        </td>

                                        <td className="py-3.5 px-3">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={product.photo}
                                                    alt={product.name}
                                                    className="w-11 h-11 rounded-lg object-cover border border-slate-200 bg-slate-100 shrink-0"
                                                    loading="lazy"
                                                />

                                                <span className="font-semibold text-slate-800">
                                                    {product.name}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="py-3.5 px-3">
                                            <div className="flex flex-wrap gap-1.5">
                                                {product.categories?.map((cat) => (
                                                    <span
                                                        key={cat}
                                                        className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#197838] border border-emerald-200/70"
                                                    >
                                                        {cat}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>

                                        <td className="py-3.5 pl-3 pr-5 text-right font-bold text-slate-900 whitespace-nowrap">
                                            ৳{Number(product.price || 0).toLocaleString()}
                                        </td>

                                        <td className="py-3.5 pl-3 pr-5">
                                            <div className="flex justify-end items-center gap-2">
                                                <button
                                                    onClick={() => openProductModal(product)}
                                                    className="btn btn-sm"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(product._id)}
                                                    className="btn btn-sm"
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

                {/* Edit Product Modal */}
                <dialog
                    ref={productModalRef}
                    className="modal modal-bottom sm:modal-middle"
                >
                    <div className="modal-box">
                        <h3 className="font-bold text-lg mb-4">
                            Edit Product
                        </h3>

                        {productDetails?._id && (
                            <form
                                key={productDetails._id}
                                onSubmit={handleUpdate}
                                className="space-y-4"
                            >
                                {/* Product Name */}
                                <div>
                                    <label className="label">
                                        Product Name
                                    </label>

                                    <input
                                        name="name"
                                        defaultValue={productDetails.name}
                                        required
                                        className="input input-bordered w-full"
                                        placeholder="Product name"
                                    />
                                </div>

                                {/* Product Price */}
                                <div>
                                    <label className="label">
                                        Product Price
                                    </label>

                                    <input
                                        name="price"
                                        type="number"
                                        min="0"
                                        defaultValue={productDetails.price}
                                        required
                                        className="input input-bordered w-full"
                                        placeholder="Price"
                                    />
                                </div>

                                {/* Product Categories */}
                                <div>
                                    <label className="label font-semibold">
                                        Select Categories
                                    </label>

                                    <div className="grid grid-cols-2 gap-3 border border-slate-200 rounded-xl p-3">
                                        {categories.map((cat) => (
                                            <label
                                                key={cat}
                                                className="flex items-center gap-2 cursor-pointer"
                                            >
                                                <input
                                                    type="checkbox"
                                                    name="categories"
                                                    value={cat}
                                                    defaultChecked={productDetails.categories?.includes(cat)}
                                                    className="checkbox checkbox-success checkbox-sm"
                                                />

                                                <span className="text-sm">
                                                    {cat}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Update Button */}
                                <button
                                    type="submit"
                                    className="btn btn-success text-white w-full"
                                >
                                    Update Product
                                </button>
                            </form>
                        )}

                        <div className="modal-action">
                            <form method="dialog">
                                <button className="btn">
                                    Close
                                </button>
                            </form>
                        </div>
                    </div>
                </dialog>
            </div>
        </section>
    );
};

export default ManageProduct;
