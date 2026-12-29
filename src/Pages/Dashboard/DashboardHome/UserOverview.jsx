import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Loading from "../../../Components/Loading";

const statusInfo = {
    pending: { label: "Under review", style: "badge-warning" },
    cancel_requested: { label: "Cancel requested", style: "badge-warning" },
    confirmed: { label: "Confirmed", style: "badge-info" },
    "on the way": { label: "On the way", style: "badge-primary" },
    delivered: { label: "Delivered", style: "badge-success" },
    cancelled: { label: "Cancelled", style: "badge-error" },
};

const formatDate = (date) =>
    date ? new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "N/A";

const UserOverview = () => {
    const axiosSecure = useAxiosSecure();

    // The server returns only the logged-in user's orders, newest first
    const {
        data: orders = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["myOrders", "recent"],
        queryFn: async () => (await axiosSecure.get("/my-orders")).data,
    });

    if (isLoading) return <Loading />;

    if (isError) {
        return <p className="py-20 text-center text-rose-600">Failed to load orders.</p>;
    }

    const recentOrders = orders.slice(0, 5);

    return (
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <h1 className="mb-4 text-xl font-bold text-slate-900">Recent Orders</h1>

            <div className="overflow-x-auto">
                <table className="table w-full">
                    <thead>
                        <tr className="bg-slate-50 text-xs uppercase text-slate-600">
                            <th>Order date</th>
                            <th>Total payable</th>
                            <th>Status</th>
                            <th className="text-right">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {recentOrders.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="py-10 text-center text-slate-400">
                                    No orders yet.
                                </td>
                            </tr>
                        ) : (
                            recentOrders.map((order) => {
                                const status = statusInfo[order.status] || statusInfo.pending;

                                return (
                                    <tr key={order._id} className="hover:bg-slate-50">
                                        <td className="whitespace-nowrap">{formatDate(order.createdAt)}</td>
                                        <td className="font-bold text-[#197838]">
                                            ৳{order.total?.toLocaleString("en-BD")}
                                        </td>
                                        <td>
                                            <span className={`badge badge-sm whitespace-nowrap ${status.style}`}>
                                                {status.label}
                                            </span>
                                        </td>
                                        <td className="text-right">
                                            <Link
                                                to="my_orders"
                                                className="btn btn-sm border-[#197838] bg-white text-[#197838] hover:bg-emerald-50"
                                            >
                                                Details
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default UserOverview;