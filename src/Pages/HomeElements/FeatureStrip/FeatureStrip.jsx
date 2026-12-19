import { FaTruck, FaComments, FaStar, FaCreditCard } from "react-icons/fa";

const features = [
    {
        id: "delivery",
        title: "Fastest Delivery Time",
        description: "24 Hours Maximum Shipping Time.",
        icon: FaTruck,
        badgeClass: "bg-emerald-50 text-[#197838] ring-emerald-200/80",
        hoverBorder: "hover:border-[#3DA25E]/50",
    },
    {
        id: "support",
        title: "Customer Support",
        description: "Best Customer Support.",
        icon: FaComments,
        badgeClass: "bg-amber-50 text-amber-600 ring-amber-200/80",
        hoverBorder: "hover:border-amber-300",
    },
    {
        id: "quality",
        title: "Premium Products",
        description: "Upto 30% Flat Discount",
        icon: FaStar,
        badgeClass: "bg-teal-50 text-teal-700 ring-teal-200/80",
        hoverBorder: "hover:border-teal-300",
    },
    {
        id: "payment",
        title: "Easy Payment",
        description: "Support All Easy Payments Methods.",
        icon: FaCreditCard,
        badgeClass: "bg-sky-50 text-sky-700 ring-sky-200/80",
        hoverBorder: "hover:border-sky-300",
    },
];

const FeatureStrip = () => {

    return (
        <section className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-center font-bold text-4xl py-10"> Why Shop With Us</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {features.map(
                    ({
                        id,
                        title,
                        description,
                        icon: Icon,
                        badgeClass,
                        hoverBorder,
                    }) => (
                        <div
                            key={id}
                            className={`group relative flex flex-col items-center text-center rounded-2xl bg-gradient-to-b from-white to-slate-50/90 border border-slate-200/80 px-6 py-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${hoverBorder}`}
                        >
                            <div
                                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-110 ${badgeClass}`}
                            >
                                <Icon className="h-6 w-6" />
                            </div>

                            <h3 className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
                                {title}
                            </h3>

                            <p className="mt-1.5 text-xs sm:text-sm text-slate-500 leading-relaxed">
                                {description}
                            </p>
                        </div>
                    )
                )}
            </div>
        </section>
    );
};

export default FeatureStrip;
