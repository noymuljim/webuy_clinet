import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Loading from "../../../Components/Loading";
import { FiArrowRight} from "react-icons/fi";
import empty from "../../../assets/ecart.jpg"
const MyOrders = () => {
    const axiosSecure = useAxiosSecure();

    const { data: orders = [], isLoading, isError } = useQuery({
        queryKey: ["myOrders"],
        queryFn: async () => (await axiosSecure.get("/my-orders")).data,
        gcTime: 0, 
    });

    if (isLoading) return <Loading />;

    if (isError) {
        return <p className="py-20 text-center text-rose-600">Failed to load orders.</p>;
    }

    if (orders.length === 0) {
        return (
          <div className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-12">
    <div className="w-full max-w-md rounded-3xl border border-slate-200/85 bg-white p-8 sm:p-10 text-center shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)]">
        
        <img src={empty} alt="" />

        <h2 className="text-xl font-bold tracking-tight text-slate-900">
            No orders yet
        </h2>

        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
            Looks like you haven&apos;t placed any orders yet. Explore fresh groceries and daily essentials to get started.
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

    return (
        <section className="mx-auto max-w-7xl space-y-4 ">
            <h1 className="text-2xl font-bold text-slate-900">My Orders</h1>

            {orders.map((order) => (
                <div key={order._id} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                        <div>
                            <p className="text-sm font-semibold text-slate-900">
                                Order #{order._id.slice(-6).toUpperCase()}
                            </p>
                            <p className="text-xs text-slate-500">
                                {new Date(order.createdAt).toLocaleString("en-BD")}
                            </p>
                        </div>
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold capitalize text-amber-700">
                            {order.status}
                        </span>
                    </div>

                    {order.items.map((item) => (
                        <div key={`${item.productId}-${item.label}`} className="flex items-center gap-3 py-3">
                            <img src={item.photo} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-slate-800">{item.name}</p>
                                <p className="text-xs text-slate-500">{item.label} × {item.quantity}</p>
                            </div>
                            <span className="text-sm font-semibold">৳{item.lineTotal.toLocaleString("en-BD")}</span>
                        </div>
                    ))}

                    <div className="flex justify-between border-t border-slate-100 pt-3 text-sm">
                        <span className="text-slate-500">
                            {order.paymentMethod === "cod" ? "Cash on delivery" : "bKash"} · Delivery ৳{order.shipment.fee}
                        </span>
                        <span className="font-bold text-[#197838]">৳{order.total.toLocaleString("en-BD")}</span>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default MyOrders;