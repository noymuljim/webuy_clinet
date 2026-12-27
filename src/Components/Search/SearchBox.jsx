import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { FiSearch } from "react-icons/fi";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const clean = (text) => text.replace(/\s+/g, " ").trim();

const SearchBox = () => {
    const [term, setTerm] = useState("");
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const query = clean(term);

    const { data: products = [], isLoading, isError } = useQuery({
        queryKey: ["searchProducts", query],
        queryFn: async () =>
            (await axiosSecure.get("/products", { params: { searchText: query } })).data,
        enabled: !!query,
    });

    // server does the filtering, show first 8
    const results = query ? products.slice(0, 8) : [];

    const handleKeyDown = (e) => {
        if (e.key === "Escape") setTerm("");
        if (e.key === "Enter" && results[0]) {
            navigate(`/details/${results[0]._id}`);
            setTerm("");
        }
    };

    return (
        <div className="relative w-full">
            <label className="flex w-full items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 focus-within:border-[#3DA25E]">
                <FiSearch className="shrink-0 text-slate-400" />
                <input
                    type="search"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="পণ্য খুঁজুন -> Bangla / English / Banglish"
                    className="w-full bg-transparent text-sm outline-none"
                />
            </label>

            {query && (
                <div className="absolute inset-x-0 top-full z-50 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
                    {isLoading ? (
                        <p className="p-4 text-sm text-slate-500">Searching...</p>
                    ) : isError ? (
                        <p className="p-4 text-sm text-rose-600">Search failed.</p>
                    ) : results.length === 0 ? (
                        <p className="p-4 text-sm text-slate-500">No product found.</p>
                    ) : (
                        results.map((p) => (
                            <Link
                                key={p._id}
                                to={`/details/${p._id}`}
                                onClick={() => setTerm("")}
                                className="flex items-center gap-3 px-3 py-2 hover:bg-emerald-50"
                            >
                                <img src={p.photo} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                                <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-800">
                                    {p.name}
                                </span>
                                <span className="text-sm font-bold text-[#197838]">
                                    {p.variants?.[0] && `৳${p.variants[0].price}`}
                                </span>
                            </Link>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchBox;