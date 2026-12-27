import {
    FiAlertTriangle,
    FiCheckCircle,
    FiClock,
    FiInfo,
    FiMapPin,
    FiMessageSquare,
    FiPercent,
    FiRefreshCw,
    FiTruck,
} from "react-icons/fi";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";

const ReturnPolicy = () => {
    return (
        <section className="px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
            <div className="bg-red-950 h-[200px] flex items-center mb-4 justify-center">
            <h1 className="text-5xl font-bold text-white ">Return Policy</h1>
            </div> 
            <div className="mx-auto max-w-5xl space-y-8">
                {/* Header Card */}
                <div className="overflow-hidden rounded-3xl border border-emerald-200/70 bg-white p-6 shadow-xs sm:p-10">
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#197838] uppercase">
                        <FiRefreshCw className="h-3.5 w-3.5" />
                        <span>Customer Care &amp; Policy</span>
                    </div>

                    <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        WeBuy Ltd Return Policy
                    </h1>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                        At <span className="font-semibold text-slate-900">WeBuy Ltd</span>, customer satisfaction is
                        our top priority. We strive to provide high-quality products and excellent service. However, if
                        you need to return a product, we offer a clear and fair return policy to make the process
                        smooth. Please read our guidelines carefully to understand the conditions and procedures.
                    </p>

                    {/* Quick Key Highlights */}
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-[#197838]">
                                <FiClock className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-900">3-Day Claim Window</p>
                                <p className="text-xs text-slate-500">Report within 3 days of delivery</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-[#197838]">
                                <FiRefreshCw className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-900">5–7 Business Days</p>
                                <p className="text-xs text-slate-500">Standard refund processing time</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-[#197838]">
                                <FiMessageSquare className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-900">Inbox Support Only</p>
                                <p className="text-xs text-slate-500">All requests via direct message</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Important Return Conditions */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                            <FiCheckCircle className="h-5 w-5" />
                        </span>
                        <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                            Important Return Conditions
                        </h2>
                    </div>

                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        <p>
                            Since we operate deliveries through a third-party service, customers must check the
                            product’s quality and quantity at the time of delivery. If any issues arise, you must file a
                            complaint within <span className="font-semibold text-slate-900">three (3) days</span> of
                            receiving your order.
                        </p>
                        <p>
                            Additionally, if you refuse to accept the delivery, a minimum delivery charge of{" "}
                            <span className="font-semibold text-slate-900">60 BDT</span> will apply for online orders.
                        </p>
                    </div>

                    <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-sm text-amber-900">
                        <FiAlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                        <p>
                            <span className="font-bold">Note:</span> Any complaints after the product has been
                            delivered will be more complicated to process.
                        </p>
                    </div>
                </div>

                {/* Dhaka vs Outside Dhaka Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Inside Dhaka */}
                    <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                                    <FiMapPin className="h-5 w-5" />
                                </span>
                                <h2 className="text-lg font-bold text-slate-900">
                                    Return Policy for Customers in Dhaka City
                                </h2>
                            </div>

                            <ol className="mt-5 space-y-3 text-sm text-slate-600 sm:text-base">
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        1
                                    </span>
                                    <span>Send the product back at your own expense.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        2
                                    </span>
                                    <span>Once we receive the item, we will verify the issue.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        3
                                    </span>
                                    <span>After approval, we will refund your money.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        4
                                    </span>
                                    <span>
                                        Depending on the order, a return charge of{" "}
                                        <span className="font-semibold text-slate-900">100–150 BDT</span> will apply.
                                    </span>
                                </li>
                            </ol>
                        </div>
                    </div>

                    {/* Outside Dhaka */}
                    <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                                    <FiTruck className="h-5 w-5" />
                                </span>
                                <h2 className="text-lg font-bold text-slate-900">
                                    Return Policy for Customers Outside Dhaka
                                </h2>
                            </div>

                            <ol className="mt-5 space-y-3 text-sm text-slate-600 sm:text-base">
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        1
                                    </span>
                                    <span>Book a return shipment to our provided address.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        2
                                    </span>
                                    <span>We will process the refund once we receive the parcel.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        3
                                    </span>
                                    <span>Refunds will be issued based on product verification.</span>
                                </li>
                            </ol>
                        </div>
                    </div>
                </div>

                {/* Inbox Notice Banner */}
                <div className="flex items-start gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 text-sm text-slate-800 sm:text-base">
                    <FiInfo className="mt-0.5 h-5 w-5 shrink-0 text-[#197838]" />
                    <p>
                        All return requests must be made through our <span className="font-bold text-[#197838]">inbox</span>.
                        We do not accept complaints, images, or refund discussions in the comment section of our social
                        media pages.
                    </p>
                </div>

                {/* Timeline & Compensation Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Complaint & Refund Timeline */}
                    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                                <FiClock className="h-5 w-5" />
                            </span>
                            <h2 className="text-lg font-bold text-slate-900">
                                Complaint &amp; Refund Timeline
                            </h2>
                        </div>

                        <ul className="mt-5 space-y-3 text-sm text-slate-600 sm:text-base">
                            <li className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#197838]" />
                                <span>
                                    Customers must file a complaint within{" "}
                                    <span className="font-semibold text-slate-900">3 days</span> of receiving the
                                    product.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#197838]" />
                                <span>We will process refunds after verifying the return request.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#197838]" />
                                <span>
                                    The entire process usually takes{" "}
                                    <span className="font-semibold text-slate-900">5–7 business days</span> to
                                    complete.
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Compensation Policy */}
                    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                                <FiPercent className="h-5 w-5" />
                            </span>
                            <h2 className="text-lg font-bold text-slate-900">Compensation Policy</h2>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                            We value your trust and understand your concerns regarding pricing and product quality. If
                            you feel that a 1,000 BDT product is worth only 500 BDT, you may claim a partial refund.
                        </p>

                        <div className="mt-4">
                            <h3 className="text-sm font-bold text-slate-900">How does this work?</h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                                If we find your claim reasonable, you can receive{" "}
                                <span className="font-semibold text-[#197838]">5–10%</span> of the product’s value as
                                compensation.
                            </p>
                        </div>

                        <div className="mt-4 rounded-2xl border border-emerald-200/70 bg-emerald-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                            <span className="font-bold text-[#197838]">Example:</span> If you paid 1,000 BDT for a
                            product but believe it is worth only 900 BDT, we may compensate you with{" "}
                            <span className="font-semibold text-slate-900">50–100 BDT</span>, depending on our review.
                        </div>
                    </div>
                </div>

                {/* Final Thoughts & Support CTA */}
                <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50/40 p-6 text-center shadow-xs sm:p-10">
                    <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Final Thoughts</h2>

                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                        At WeBuy Ltd, we aim to provide a fair and transparent return &amp; refund process. Please
                        ensure you check your product upon delivery to avoid complications. If you have any issues,
                        reach out within 3 days so we can assist you promptly.
                    </p>

                    <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                        For any return-related inquiries, feel free to contact our customer support team via inbox. We
                        are here to help!
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <a
                            href="https://www.facebook.com/Grpcery"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#197838] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14632e]"
                        >
                            <FaFacebookF className="h-4 w-4" />
                            <span>Message on Facebook</span>
                        </a>

                        <a
                            href="https://wa.me/8801733758571"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-2xs transition hover:border-emerald-200 hover:bg-emerald-50/60 hover:text-[#197838]"
                        >
                            <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                            <span>WhatsApp Support</span>
                        </a>
                    </div>

                    <p className="mt-6 text-sm font-bold text-[#197838]">
                        Happy Shopping with WeBuy Ltd!
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ReturnPolicy;
