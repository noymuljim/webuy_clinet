import { Link, useNavigate } from "react-router";
import anim from "../assets/forbidden403.svg";
import { FaArrowLeft, FaHome, FaLock } from "react-icons/fa";

const Forbidden = () => {
    const navigate = useNavigate();

    return (
        <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#f7f8fa] px-4 py-12 font-sans antialiased sm:px-6 lg:px-8">
            {/* Subtle ambient accents */}
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-slate-200/40 blur-3xl" />

            <div className="relative z-10 w-full max-w-5xl">
                <div className="grid items-center gap-8 rounded-3xl border border-slate-200/85 bg-white p-6 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)] sm:p-10 md:grid-cols-12 md:gap-10 md:p-12">
                    {/* Illustration Panel */}
                    <div className="order-2 flex items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50/80 p-6 md:order-1 md:col-span-5 md:p-8">
                        <img
                            src={anim}
                            alt="403 Access Restricted"
                            className="w-full max-w-[260px] object-contain"
                        />
                    </div>

                    {/* Text Content */}
                    <div className="order-1 text-center md:order-2 md:col-span-7 md:text-left">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-rose-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-rose-700">
                            <FaLock size={11} />

                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">

                            Access   <span className=" text-[#197838]">
                                Denied
                            </span>
                        </h1>

                        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-500 sm:text-base sm:leading-7 md:mx-0">
                            You don&apos;t have permission to view this page. Check your
                            account role or return to the store to continue browsing.
                        </p>

                        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
                            >
                                <FaArrowLeft size={13} />
                                Go Back
                            </button>

                            <Link
                                to="/"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#197838] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#14632e] hover:shadow active:scale-[0.98]"
                            >
                                <FaHome size={15} />
                                Back to Store
                            </Link>
                        </div>

                        <div className="mt-7 border-t border-slate-200/70 pt-4">
                            <p className="text-xs text-slate-400">
                                Need store admin permissions? Contact your WeBuy administrator.
                            </p>
                        </div>
                    </div>
                </div>

                <p className="mt-6 text-center text-xs tracking-wide text-slate-400">
                    © {new Date().getFullYear()} WeBuy. All rights reserved.
                </p>
            </div>
        </section>
    );
};

export default Forbidden;
