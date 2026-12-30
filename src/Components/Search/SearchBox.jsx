import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { FiSearch, FiX } from "react-icons/fi";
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

    const openFirstResult = () => {
        if (results[0]) {
            navigate(`/details/${results[0]._id}`);
            setTerm("");
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Escape") setTerm("");
        if (e.key === "Enter") {
            e.preventDefault();
            openFirstResult();
        }
    };

    return (
        <div className="relative w-full">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    openFirstResult();
                }}
                className="relative flex h-12 w-full items-center rounded-full bg-white pl-5 pr-14 shadow-[0_6px_22px_rgba(0,0,0,0.08)] ring-1 ring-slate-200/70 transition focus-within:ring-2 focus-within:ring-[#3DA25E]/40"
            >
                <input
                    type="text"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="পণ্য খুঁজুন -> Bangla / English / Banglish"
                    className="w-full bg-transparent text-sm text-slate-700 placeholder:font-light placeholder:text-slate-500 outline-none"
                />

                {term && (
                    <button
                        type="button"
                        onClick={() => setTerm("")}
                        aria-label="Clear search"
                        className="mr-1.5 inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                    >
                        <FiX className="h-3.5 w-3.5" />
                    </button>
                )}

                <button
                    type="submit"
                    aria-label="Search"
                    className="absolute right-0 top-1/2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#2B2623] text-white shadow-[-8px_0_18px_rgba(0,0,0,0.16)] transition hover:bg-[#197838] active:scale-95"
                >
                    <FiSearch className="h-5 w-5 stroke-[1.8]" />
                </button>
            </form>

            {query && (
                <div className="absolute inset-x-0 top-full z-50 mt-2.5 max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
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
                                className="flex items-center gap-3 px-4 py-2.5 hover:bg-emerald-50"
                            >
                                <img
                                    src={p.photo}
                                    alt={p.name}
                                    className="h-10 w-10 rounded-lg object-cover"
                                />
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
