import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { FiArrowUpRight, FiBox, FiCheckCircle, FiClock, FiXCircle } from "react-icons/fi";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import useAuth from "../../../Hooks/useAuth";
import { IoIosArrowDown } from "react-icons/io";

// date in Bangladesh time, n days back
const dayAgo = (n) =>
    new Date(Date.now() - n * 86400000).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

const PRESETS = [
    { label: "Today", days: 0 },
    { label: "7 days", days: 6 },
    { label: "30 days", days: 29 },
    { label: "1 year", days: 364 },
    { label: "All time", days: null },
];

// more than 31 days of data: group by month
const toBars = (daily) => {
    if (daily.length <= 31) return daily.map((d) => ({ ...d, name: d.date.slice(5) }));
    const months = {};
    daily.forEach(({ date, revenue, orders }) => {
        const key = date.slice(0, 7);
        months[key] ??= { date: key, name: key, revenue: 0, orders: 0 };
        months[key].revenue += revenue;
        months[key].orders += orders;
    });
    return Object.values(months);
};

const ChartTip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const { date, revenue, orders } = payload[0].payload;
    return (
        <div className="rounded-xl bg-white px-3 py-2 text-xs shadow-lg">
            <p className="text-slate-500">{date}</p>
            <p className="font-semibold text-orange-500">৳{revenue.toLocaleString("en-BD")}</p>
            <p className="font-semibold text-slate-700">{orders} orders</p>
        </div>
    );
};

const AdminOverview = () => {
    const [hovered, setHovered] = useState(null);
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [range, setRange] = useState({ from: "", to: "" }); // empty = all time

    const { data, isLoading, isError } = useQuery({
        queryKey: ["adminStats", range.from, range.to],
        queryFn: async () => (await axiosSecure.get("/admin/stats", { params: range })).data,
    });

    const cards = [
        { title: "Total products", value: data?.totalProducts, icon: FiBox, to: "/dashboard/manage_product" },
        { title: "Confirmed orders", value: data?.confirmed, icon: FiCheckCircle, to: "/dashboard/manage_all_orders" },
        { title: "Cancelled orders", value: data?.cancelled, icon: FiXCircle, to: "/dashboard/manage_all_orders" },
        { title: "Pending orders", value: data?.pending, icon: FiClock, to: "/dashboard/manage_all_orders" },
    ];

    const bars = toBars(data?.daily ?? []);
    const activeBar = hovered ?? bars.length - 1; // latest bar is orange by default

    return (
        <section className="space-y-5">
            <div>
                <h1 className="text-2xl font-semibold text-slate-900">
                    Welcome, {user?.displayName?.split(" ")[0] || "Admin"} 👋
                </h1>
                <p className="text-sm text-slate-500">An overview of orders, sales and revenue.</p>
            </div>

            {isError && <p className="text-rose-600">Failed to load stats.</p>}

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                {/* 2 x 2 cards */}
                <div className="grid grid-cols-2 gap-4">
                    {cards.map(({ title, value, icon: Icon, to }) => (
                        <div key={title} className="flex flex-col justify-between gap-6 rounded-3xl bg-white p-5">
                            <div className="flex items-start justify-between gap-2">
                                <p className="text-slate-600">{title}</p>
                                <span className="rounded-full bg-slate-100 p-3"><Icon size={18} /></span>
                            </div>
                            <div>
                                <p className="text-4xl font-semibold text-slate-900">{isLoading ? "…" : value ?? 0}</p>
                                <Link to={to} className="mt-2 flex items-center justify-end gap-1 text-xs text-green-700 hover:text-orange-500">
                                    Details <FiArrowUpRight />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* revenue chart */}
                <div className="min-w-0 rounded-3xl bg-white p-5">
                    <h2 className="mb-3 text-lg font-medium">Total Revenue Overview</h2>
                 <div className="flex flex-wrap items-center gap-2">
    {PRESETS.map(({ label, days }) => {
        const next = days === null ? { from: "", to: "" } : { from: dayAgo(days), to: dayAgo(0) };
        const active = next.from === range.from && next.to === range.to;
        return (
            <button key={label} type="button" onClick={() => { setRange(next); setHovered(null); }}
                className={`btn btn-sm rounded-full ${active ? "border-none bg-orange-500 text-white" : "bg-white"}`}>
                {label}
            </button>
        );
    })}

    <div className="dropdown dropdown-end">
        <div tabIndex={0} role="button"
            className={`btn btn-sm rounded-full ${range.from || range.to ? "border-none bg-orange-500 text-white" : "bg-white"}`}>
            Custom <IoIosArrowDown />

        </div>
        <div tabIndex={0} className="dropdown-content z-20 mt-2 flex flex-wrap items-center gap-2 rounded-2xl bg-white p-3 shadow-lg border border-slate-200">
            <input type="date" aria-label="From date" className="input input-sm w-36" value={range.from}
                max={range.to || dayAgo(0)} onChange={(e) => setRange({ ...range, from: e.target.value })} />
            <input type="date" aria-label="To date" className="input input-sm w-36" value={range.to}
                min={range.from} max={dayAgo(0)} onChange={(e) => setRange({ ...range, to: e.target.value })} />
        </div>
    </div>
</div>

                    <p className="my-4 break-words text-4xl font-semibold">৳{(data?.revenue ?? 0).toLocaleString("en-BD")}</p>

                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={bars} onMouseLeave={() => setHovered(null)}>
                            <CartesianGrid strokeDasharray="4 4" vertical={false} />
                            <XAxis dataKey="name" fontSize={11} axisLine={false} tickLine={false} />
                            <YAxis fontSize={11} axisLine={false} tickLine={false} width={45}
                                tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : v)} />
                            <Tooltip content={<ChartTip />} cursor={false} />
                            <Bar dataKey="revenue" radius={[8, 8, 0, 0]} maxBarSize={42} onMouseEnter={(_, i) => setHovered(i)}>
                                {bars.map((bar, i) => (
                                    <Cell key={bar.date} fill={i === activeBar ? "#f08a3c" : "#e8eaee"} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                    <p className="text-xs text-slate-400">Subtotal of orders, without delivery charge</p>
                </div>
            </div>
        </section>
    );
};

export default AdminOverview;