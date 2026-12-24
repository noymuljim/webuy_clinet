
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { FcHighPriority, FcOk, FcReadingEbook, FcShipped } from "react-icons/fc";

const ManageAllOrders = () => {
    const axiosSecure = useAxiosSecure();

    const {
        data: orders = [],
        isLoading,
        isError,
        error,
        refetch
    } = useQuery({
        queryKey: ["allOrders"],
        queryFn: async () => {
            const res = await axiosSecure.get("/orders");
            return res.data;
        },

    });

    const updateStatus = async (id, status) => {
        await axiosSecure.patch(`/orders/${id}/status`, { status });
        refetch();
    };

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-BD", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-60">
                <span className="loading loading-spinner loading-lg text-[#3DA25E]"></span>
            </div>
        );
    }

    if (isError) {
        return (
            <p className="text-center text-red-500 py-10">
                {error?.message || "Failed to load orders."}
            </p>
        );
    }


    const statusStyle = {
        pending: "badge-warning",
        confirmed: "badge-info",
        "on the way": "badge-primary",
        delivered: "badge-success",
        cancelled: "badge-error",
    };
    return (
        <section className="p-4 sm:p-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Manage All Orders
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        View and manage customer orders.
                    </p>
                </div>

                <div className="bg-emerald-50 text-[#197838] px-4 py-2 rounded-xl text-sm font-semibold">
                    Total Orders: {orders.length}
                </div>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200 shadow-sm">
                <table className="table w-full">
                    <thead>
                        <tr className="bg-slate-50 text-slate-600 text-xs uppercase">
                            <th>#</th>
                            <th>Customer</th>
                            <th>Products</th>
                            <th>Subtotal</th>
                            
                            <th>Total</th>
                            <th>Payment</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="9" className="text-center py-12 text-slate-400">
                                    No orders found.
                                </td>
                            </tr>
                        ) : (
                            orders.map((order, index) => (
                                <tr key={order._id} className="hover:bg-slate-50 align-top">

                                    <td>{index + 1}</td>

                                    {/* Customer */}
                                    <td className="min-w-48">
                                        <p className="font-semibold text-slate-700 capitalize">
                                            {order.customer?.name || "N/A"}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {order.customer?.mobile}
                                        </p>
                                        <p className="text-xs text-slate-400 mt-1">
                                            {order.userEmail}
                                        </p>
                                        <p className="text-xs text-slate-400 mt-1 whitespace-normal">
                                            {order.customer?.address}
                                        </p>
                                    </td>

                                    {/* Products */}
                                    <td className="min-w-56">
                                        <div className="space-y-3">
                                            {order.items?.map((item, i) => (
                                                <div key={item.key || i} className="flex items-center gap-2">
                                                    <img
                                                        src={item.photo}
                                                        alt={item.name}
                                                        className="w-10 h-10 rounded-lg object-cover border border-slate-100"
                                                    />
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-700">
                                                            {item.name}
                                                        </p>
                                                        <p className="text-xs text-slate-400">
                                                            {item.label} × {item.quantity}
                                                        </p>
                                                        <p className="text-xs font-semibold text-slate-600">
                                                            ৳{item.lineTotal}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </td>

                                    <td className="font-medium">
                                        ৳{order.subtotal}
                                    </td>

                                    {/* Shipping */}
                                  

                                    {/* Total */}
                                    <td className="font-bold text-[#197838]">
                                        ৳{order.total}
                                    </td>

                                    {/* Payment */}
                                    <td>
                                        <div className="flex flex-col items-start gap-1">
                                            <span className="badge badge-outline badge-sm uppercase">
                                                {order.paymentMethod || "N/A"}
                                            </span>

                                            {order.bkashPayment?.transactionId && (
                                                <span className=" text-[11px] font-semibold text-blue-600 select-all">
                                                    {order.bkashPayment.transactionId}
                                                </span>
                                            )}
                                        </div>
                                    </td>


                                    {/* Date */}
                                    <td className="text-sm whitespace-nowrap">
                                        {formatDate(order.createdAt)}
                                    </td>

                                    {/* Status */}
                                    <td>
                                        <span className={`badge badge-sm capitalize whitespace-nowrap ${statusStyle[order.status] || "badge-warning"}`}>
                                            {order.status || "pending"}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            {/* Confirm */}
                                            <div className="group relative inline-flex">
                                                <button
                                                    type="button"
                                                    aria-label="Confirm order"
                                                    // disabled={order.status !== "pending"}
                                                    onClick={() => updateStatus(order._id, "confirmed")}
                                                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-emerald-200/80 bg-gray-300 text-lg text-[#197838] transition hover:border-[#197838] hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                                                >
                                                    <FcOk />
                                                </button>
                                                <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                                                    Confirm
                                                </span>
                                            </div>

                                            {/* Cancel */}
                                            <div className="group relative inline-flex">
                                                <button
                                                    type="button"
                                                    aria-label="Cancel order"
                                                    // disabled={order.status !== "pending"}
                                                    onClick={() => updateStatus(order._id, "cancelled")}
                                                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-emerald-200/80 bg-gray-300 text-lg text-[#197838] transition hover:border-[#197838] hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                                                >
                                                    <FcHighPriority />
                                                </button>
                                                <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                                                    Cancel
                                                </span>
                                            </div>

                                            {/* On the way */}
                                            <div className="group relative inline-flex">
                                                <button
                                                    type="button"
                                                    aria-label="Mark order as on the way"
                                                    disabled={order.status !== "confirmed"}
                                                    onClick={() => updateStatus(order._id, "on the way")}
                                                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-emerald-200/80 bg-gray-300 text-lg text-[#197838] transition hover:border-[#197838] hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                                                >
                                                    <FcShipped />
                                                </button>
                                                <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                                                    On the way
                                                </span>
                                            </div>

                                            {/* Delivered */}
                                            <div className="group relative inline-flex">
                                                <button
                                                    type="button"
                                                    disabled={order.status !== "on the way"}
                                                    onClick={() => updateStatus(order._id, "delivered")}
                                                    aria-label="Mark order as delivered"
                                                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-emerald-200/80 bg-gray-300 text-lg text-[#197838] transition hover:border-[#197838] hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                                                >
                                                    <FcReadingEbook />
                                                </button>
                                                <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                                                    Delivered
                                                </span>
                                            </div>
                                        </div>

                                    </td>

                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default ManageAllOrders;
