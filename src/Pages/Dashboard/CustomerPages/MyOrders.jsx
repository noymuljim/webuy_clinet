import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Loading from "../../../Components/Loading";
import { FiArrowRight, FiCheck, FiX } from "react-icons/fi";
import empty from "../../../assets/ecart.jpg";

const formatDate = (date, options) => (date ? new Date(date).toLocaleDateString("en-GB", options) : "N/A");

const money = (amount) => `৳${Number(amount || 0).toLocaleString("en-BD")}`;

const paymentLabel = (method) => (method === "cod" ? "Cash on delivery" : "bKash");

// Estimated delivery: 3 days after the order date
const estimatedDelivery = (createdAt) => {
    if (!createdAt) return "N/A";
    const date = new Date(createdAt);
    date.setDate(date.getDate() + 3);
    return formatDate(date, { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
};

const getSteps = (order) => {
    const cancelled = order.status === "cancelled";
    const requested = order.status === "cancel_requested";
    // How far the order has moved: pending = 2 (under review), confirmed = 3, on the way = 4, delivered = 5
    const reached =
        { cancel_requested: 3, confirmed: 3, "on the way": 4, delivered: 5, cancelled: 3 }[order.status] || 2;

    const steps = [
        { label: "Ordered", done: true, date: formatDate(order.createdAt) },
        { label: "Under review", done: true },
        {
            label: cancelled ? "Cancelled" : requested ? "Cancel requested" : "Confirmed",
            done: reached >= 3,
            cancelled,
            requested,
        },
    ];

    // A cancelled or cancel-requested order stops at the third step
    if (cancelled || requested) return steps;

    return [...steps, { label: "On the way", done: reached >= 4 }, { label: "Delivered", done: reached >= 5 }];
};

const OrderProgress = ({ order }) => {
    const steps = getSteps(order);
    const nextIndex = steps.findIndex((step) => !step.done);
    const color = (step) => {
        if (step.cancelled) return "bg-rose-500";
        if (step.requested) return "bg-amber-500";
        if (step.done) return "bg-[#6FB179]";
        return steps.indexOf(step) === nextIndex ? "bg-[#EDC152]" : "bg-[#F6DF98]";
    };
    const textColor = (step) => {
        if (step.cancelled) return "font-semibold text-rose-600";
        if (step.requested) return "font-semibold text-amber-600";
        return "text-slate-500";
    };

    return (
        <ol className="flex w-full">
            {steps.map((step, index) => (
                <li key={step.label} className="relative flex flex-1 flex-col items-center text-center">
                    {index < steps.length - 1 && (
                        <span
                            className={`absolute left-[calc(50%+14px)] top-[9px] h-0.5 w-[calc(100%-28px)] ${color(steps[index + 1])}`}
                        />
                    )}
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${color(step)}`}>
                        {step.cancelled ? (
                            <FiX className="h-3 w-3" strokeWidth={4} />
                        ) : (
                            step.done && !step.requested && <FiCheck className="h-3 w-3" strokeWidth={4} />
                        )}
                    </span>
                    <span className={`mt-2 text-[10px] sm:text-sm ${textColor(step)}`}>{step.label}</span>
                    {step.date && (
                        <span className="mt-1 text-[10px] font-semibold text-slate-800 sm:text-sm">{step.date}</span>
                    )}
                    <span className="sr-only">{step.done && !step.requested ? "completed" : "not completed"}</span>
                </li>
            ))}
        </ol>
    );
};

const MyOrders = () => {
    const axiosSecure = useAxiosSecure();

    const {
        data: orders = [],
        isLoading,
        isError,
        refetch,
    } = useQuery({
        queryKey: ["myOrders"],
        queryFn: async () => (await axiosSecure.get("/my-orders")).data,
        gcTime: 0,
    });

    const handleCancel = async (order) => {
        const { isConfirmed } = await Swal.fire({
            title: "Cancel this order?",
            text: "An admin will review your request.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            confirmButtonText: "Yes, request cancel",
            cancelButtonText: "Keep order",
        });
        if (!isConfirmed) return;

        try {
            await axiosSecure.patch(`/orders/${order._id}/cancel-request`);
            Swal.fire({ icon: "success", title: "Cancel request sent", timer: 1500, showConfirmButton: false });
        } catch (error) {
            Swal.fire({ icon: "error", title: error.response?.data?.message || "Request failed" });
        }
        refetch();
    };

    if (isLoading) return <Loading />;

    if (isError) {
        return <p className="py-20 text-center text-rose-600">Failed to load orders.</p>;
    }

    if (orders.length === 0) {


        return (
            <div className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-12">
                <div className="w-full max-w-md rounded-3xl border border-slate-200/85 bg-white p-8 text-center shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)] sm:p-10">
                    <img src={empty} alt="" />

                    <h2 className="text-xl font-bold tracking-tight text-slate-900">No orders yet</h2>

                    <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                        Looks like you haven&apos;t placed any orders yet. Explore fresh groceries and daily essentials
                        to get started.
                    </p>

                    <Link
                        to="/"
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#197838] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14632e] active:scale-[0.99]"
                    >
                        <span>Continue Shopping</span>
                        <FiArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        );
    }
const statusBadge = (status) => {
    const styles = {
        pending: "bg-amber-50 text-amber-700 border-amber-200",
        confirmed: "bg-blue-50 text-blue-700 border-blue-200",
        "on the way": "bg-indigo-50 text-indigo-700 border-indigo-200",
        delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
        cancel_requested: "bg-orange-50 text-orange-700 border-orange-200",
        cancelled: "bg-rose-50 text-rose-700 border-rose-200",
    };
    const labels = {
        pending: "Under Review",
        confirmed: "Confirmed",
        "on the way": "On the Way",
        delivered: "Delivered",
        cancel_requested: "Cancel Requested",
        cancelled: "Cancelled",
    };
    return (
        <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                styles[status] || "bg-slate-100 text-slate-600 border-slate-200"
            }`}
        >
            {labels[status] || status}
        </span>
    );
};
    return (
        <section className="mx-auto max-w-7xl space-y-4">
            <h1 className="text-2xl font-bold text-slate-900">My Orders</h1>

           {orders.map((order) => {
    const orderNo = order._id.slice(-6).toUpperCase();
    const orderDate = formatDate(order.createdAt, { day: "numeric", month: "short", year: "numeric" });
    const fee = order.shipment?.fee ?? 0;
    const subtotal = Math.max(0, Number(order.total || 0) - Number(fee || 0));
    const payment = paymentLabel(order.paymentMethod);

    return (
        <article
            key={order._id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
        >
            {/* Header */}
            <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/60 px-4 py-3.5 sm:px-6">
                <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                        Order #{orderNo}
                    </h2>
                    {statusBadge(order.status)}
                </div>
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                    Placed on {orderDate}
                </p>
            </header>

            {/* Body: 2-Column Layout on Desktop */}
            <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-3">
                {/* Left: Products + Progress */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-2">
                    <div className="divide-y divide-slate-100">
                        {order.items.map((item) => (
                            <div
                                key={`${item.productId}-${item.label}`}
                                className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                            >
                                <img
                                    src={item.photo}
                                    alt={item.name}
                                    className="h-20 w-20 shrink-0 rounded-xl border border-slate-200 bg-white object-contain p-1.5 sm:h-24 sm:w-24"
                                />
                                <div className="min-w-0 flex-1">
                                    <h3 className="line-clamp-2 text-sm font-bold text-slate-800 sm:text-base">
                                        {item.name}
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                        Size: {item.label} <span className="mx-1.5 text-slate-300">•</span> Qty: {item.quantity}
                                    </p>
                                    <p className="mt-1.5 text-sm font-bold text-slate-900 sm:text-base">
                                        {money(item.lineTotal)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="pt-2">
                        <OrderProgress order={order} />
                    </div>
                </div>

                {/* Right: Invoice Summary Sidebar */}
                <aside className="flex flex-col justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                    <div>
                        <h3 className="text-sm font-bold text-slate-900">Order Summary</h3>
                       
                    <div className=" border-b border-gray-200 pb-4">
                            <p>
                    <span className="font-medium text-slate-700">Delivery address:</span>{" "}
                    {order.customer?.address || "N/A"}
                </p>
                {order.status !== "cancelled" && order.status !== "delivered" && (
                    <p>
                        <span className="font-medium text-slate-700 ">Est. Delivery:</span>{" "}
                        {estimatedDelivery(order.createdAt)}
                    </p>
                )}
                    </div>
                        <dl className="mt-3 space-y-2 text-sm">
                            <div className="flex justify-between text-slate-600">
                                <dt>Subtotal</dt>
                                <dd className="font-medium text-slate-900">{money(subtotal)}</dd>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <dt>Delivery Fee</dt>
                                <dd className="font-medium text-slate-900">{money(fee)}</dd>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <dt>Payment</dt>
                                <dd className="font-medium text-slate-900">{payment}</dd>
                            </div>
                            <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-bold text-slate-900">
                                <dt>Total Payable</dt>
                                <dd className="text-[#197838]">{money(order.total)}</dd>
                            </div>
                            
                        </dl>
                    </div>

                    {order.status === "pending" && (
                        <button
                            type="button"
                            onClick={() => handleCancel(order)}
                            className="mt-4 w-full cursor-pointer rounded-lg border border-rose-300 bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 active:scale-[0.99]"
                        >
                            Cancel Order
                        </button>
                    )}

                    {order.status === "cancel_requested" && (
                        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-gray-700">
                            Cancellation request is under review
                        </p>
                    )}
                </aside>
            </div>

        
        </article>
    );
})}
        </section>
    );
};

export default MyOrders;