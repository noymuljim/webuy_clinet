import { Link } from "react-router";
import {
    FiArrowRight,
    FiBox,
    FiCheckCircle,
    FiClock,
    FiDollarSign,
    FiGlobe,
    FiMapPin,
    FiPackage,
    FiRefreshCw,
    FiShield,
    FiTruck,
    FiZap,
} from "react-icons/fi";

const whyChooseUs = [
    {
        icon: FiZap,
        title: "Expedited Processing",
        description:
            "As soon as your order is received, our team works diligently to process it and prepare it for shipment. We aim to get your items out the door as quickly as possible.",
    },
    {
        icon: FiClock,
        title: "On-time Delivery",
        description:
            "We know your time is valuable, which is why we offer multiple delivery options to suit your schedule. From same day shipping to express delivery, we ensure your order arrives promptly.",
    },
    {
        icon: FiMapPin,
        title: "Real-time Tracking",
        description:
            "Stay up-to-date with your order progress with our intuitive tracking system. You will always know where your bag is and when to expect it.",
    },
    {
        icon: FiShield,
        title: "Safe Packaging",
        description:
            "Each item is carefully packed to prevent damage during transit. We use quality materials to keep your package safe, so you can be confident about your delivery.",
    },
];

const deliveryOptions = [
    {
        badge: "3–5 Business Days",
        title: "Standard Distribution",
        subtitle: "Cost-effective planned delivery",
        description:
            "For those who aren’t in a hurry, our standard delivery service is the most cost-effective option. We aim to dispatch your order within 3–5 business days. This service is ideal for most customers who can plan ahead and want to save on delivery fees.",
        icon: FiTruck,
    },
    {
        badge: "1–2 Business Days",
        title: "Fast Delivery",
        subtitle: "Express doorstep service",
        description:
            "Need things urgently? Our fast delivery service guarantees that your order will arrive in 1–2 business days. This option is perfect for customers who want quick service without waiting too long.",
        icon: FiZap,
        featured: true,
    },
    {
        badge: "Order Before 12:00 PM",
        title: "Same Day Delivery",
        subtitle: "Selected locations only",
        description:
            "At selected locations we offer same day delivery for orders placed before 12:00 PM. This is a fantastic option if you need an immediate action, like an important item or a gift. If you have one of our covered locations, this service will deliver your item to you the same day you place your order.",
        icon: FiClock,
    },
    {
        badge: "7–10 Business Days",
        title: "International Shipping",
        subtitle: "Worldwide tracked dispatch",
        description:
            "We offer international shipping options to our global customers. Enjoy the convenience of shopping at WeBuy Ltd anywhere in the world. Your order will be dispatched within 7–10 business days depending on your destination, with security tracking every step of the way.",
        icon: FiGlobe,
    },
];

const ShippingDelivery = () => {
    return (
        <section className="px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
             <div className="bg-red-950 h-[200px] flex items-center mb-4 justify-center">
            <h1 className="text-5xl font-bold text-white ">Shipping</h1>
            </div> 
            <div className="mx-auto max-w-5xl space-y-8">
                {/* Header Card */}
                <div className="overflow-hidden rounded-3xl border border-emerald-200/70 bg-white p-6 shadow-xs sm:p-10">
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#197838] uppercase">
                        <FiTruck className="h-3.5 w-3.5" />
                        <span>Shipping &amp; Delivery</span>
                    </div>

                    <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        Fast Delivery at WeBuy Ltd: Reliable Shipping for Any Need
                    </h1>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                        At <span className="font-semibold text-slate-900">WeBuy Ltd</span>, we understand the
                        importance of fast and reliable shipping. Whether you are making a last-minute purchase or want
                        your order delivered as quickly as possible, our expedited delivery options are designed to
                        meet your needs. With a variety of shipping options, convenient payment options and a focus on
                        customer satisfaction, we are committed to the safe and timely delivery of your goods.
                    </p>
                </div>

                {/* Why Choose Fast Shipping */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                    <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                        Why Choose Fast Shipping on WeBuy Ltd?
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                        When it comes to online shopping, nothing beats the peace of mind that comes from knowing your
                        order will arrive on time. At WeBuy Ltd, we prioritize speed and reliability. Here’s why our
                        services stand out:
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {whyChooseUs.map(({ icon: Icon, title, description }) => (
                            <div
                                key={title}
                                className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-emerald-200/80 hover:bg-emerald-50/30"
                            >
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-[#197838]">
                                    <Icon className="h-5 w-5" />
                                </span>
                                <div>
                                    <h3 className="text-base font-bold text-slate-900">{title}</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Delivery Options Grid */}
                <div className="space-y-4">
                    <div className="px-1">
                        <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                            Our Quick Delivery Options
                        </h2>
                        <p className="mt-1 text-sm text-slate-600 sm:text-base">
                            At WeBuy Ltd we offer a variety of fast delivery options to meet your needs, whether you
                            need to order immediately or can wait a few days.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {deliveryOptions.map(({ badge, title, subtitle, description, icon: Icon, featured }) => (
                            <div
                                key={title}
                                className={`flex flex-col justify-between rounded-3xl border p-6 shadow-xs transition sm:p-7 ${
                                    featured
                                        ? "border-emerald-300 bg-gradient-to-br from-emerald-50/70 via-white to-white"
                                        : "border-slate-200/80 bg-white"
                                }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-[#197838]">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#197838] ring-1 ring-emerald-200/80">
                                            {badge}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-lg font-extrabold text-slate-900">{title}</h3>
                                    <p className="text-xs font-semibold text-[#197838]">{subtitle}</p>

                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Distribution Costs & Order Tracking */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Distribution Costs */}
                    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                                <FiDollarSign className="h-5 w-5" />
                            </span>
                            <h2 className="text-lg font-bold text-slate-900">
                                How We Calculate Distribution Costs
                            </h2>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                            Delivery costs at WeBuy Ltd depend on a number of factors, such as delivery method, order
                            size and destination.
                        </p>

                        <div className="mt-4 rounded-2xl border border-emerald-200/70 bg-emerald-50/60 p-4">
                            <h3 className="text-sm font-bold text-[#197838]">Regional Distribution</h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-700">
                                For orders within the same country, WeBuy Ltd offers free shipping on eligible
                                products (see our website for specifics). For small or inexpensive orders, a small
                                shipping fee applies.
                            </p>
                        </div>
                    </div>

                    {/* Order Tracking */}
                    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                                <FiMapPin className="h-5 w-5" />
                            </span>
                            <h2 className="text-lg font-bold text-slate-900">
                                Order Tracking Made Easier
                            </h2>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                            Once your order has shipped, we will send you a tracking number to track the progress of
                            your order. Our user-friendly tracking system provides:
                        </p>

                        <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                            <li className="flex items-center gap-2.5">
                                <FiCheckCircle className="h-4 w-4 shrink-0 text-[#197838]" />
                                <span>Estimated delivery date for your order.</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <FiCheckCircle className="h-4 w-4 shrink-0 text-[#197838]" />
                                <span>Current location of your package.</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <FiCheckCircle className="h-4 w-4 shrink-0 text-[#197838]" />
                                <span>Real-time delivery development updates.</span>
                            </li>
                        </ul>

                        <p className="mt-4 text-xs text-slate-500">
                            Tracking your order gives you confidence that your purchase is arriving and helps you plan
                            delivery.
                        </p>
                    </div>
                </div>

                {/* Packaging & Handling + Return & Refund */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Packaging and Handling */}
                    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                                <FiPackage className="h-5 w-5" />
                            </span>
                            <h2 className="text-lg font-bold text-slate-900">
                                Packaging &amp; Handling: We Prioritize Quality
                            </h2>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                            We use safe and reliable packaging to ensure your product arrives in perfect condition.
                            Each order is carefully managed using the following measures:
                        </p>

                        <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                            <li className="flex items-center gap-2.5">
                                <FiBox className="h-4 w-4 shrink-0 text-[#197838]" />
                                <span>Hard boxes for delicate &amp; soft goods.</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <FiShield className="h-4 w-4 shrink-0 text-[#197838]" />
                                <span>Bubble wrap and padding for extra protection.</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <FiCheckCircle className="h-4 w-4 shrink-0 text-[#197838]" />
                                <span>Tamperproof seal for security.</span>
                            </li>
                        </ul>

                        <p className="mt-4 text-xs leading-relaxed text-slate-500">
                            Your satisfaction is our top priority, and we take every precaution to protect your items
                            during shipping.
                        </p>
                    </div>

                    {/* Return & Refund Summary */}
                    <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                                    <FiRefreshCw className="h-5 w-5" />
                                </span>
                                <h2 className="text-lg font-bold text-slate-900">Return &amp; Refund Policy</h2>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                                At WeBuy Ltd we want you to be completely happy with your purchase. If you are not
                                happy with your item or it happens to be damaged, we offer a straightforward return and
                                refund policy:
                            </p>

                            <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        1
                                    </span>
                                    <span>Contact our customer service team within 7 days of receiving the item.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        2
                                    </span>
                                    <span>Provide your order number and reason for return.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#197838]">
                                        3
                                    </span>
                                    <span>
                                        Once approved, return the item back and we will process your refund or
                                        exchange.
                                    </span>
                                </li>
                            </ol>
                        </div>

                        <div className="mt-5">
                            <Link
                                to="/return-policy"
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#197838] transition hover:underline"
                            >
                                <span>See our Returns page for more information</span>
                                <FiArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Conclusion & Support CTA */}
                <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50/40 p-6 text-center shadow-xs sm:p-10">
                    <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                        Seamless &amp; Hassle-Free Delivery
                    </h2>

                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                        WeBuy Ltd is committed to providing fast delivery options to make your shopping experience
                        seamless and hassle-free. From express delivery to same-day shipping, we prioritize fast,
                        reliable and secure service to ensure your orders arrive on time and in perfect condition.
                    </p>

                    
                </div>
            </div>
        </section>
    );
};

export default ShippingDelivery;
