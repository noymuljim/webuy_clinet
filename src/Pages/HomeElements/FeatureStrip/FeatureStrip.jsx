
import { FaTruck, FaComments, FaStar, FaCreditCard } from "react-icons/fa";

const features = [
    {
        id: "delivery",
        title: "Fastest Delivery Time",
        description: "24 Hours Maximum Shipping Time.",
        icon: FaTruck,
        badgeClass: "bg-emerald-100 text-[#197838]",
    },
    {
        id: "support",
        title: "Customer Support",
        description: "Best Customer Support.",
        icon: FaComments,
        badgeClass: "bg-amber-100 text-amber-600",
    },
    {
        id: "quality",
        title: "Premium Products",
        description: "Upto 30% Flat Discount.",
        icon: FaStar,
        badgeClass: "bg-teal-100 text-teal-700",
    },
    {
        id: "payment",
        title: "Easy Payment",
        description: "Support All Easy Payment Methods.",
        icon: FaCreditCard,
        badgeClass: "bg-sky-100 text-sky-700",
    },
];

const FeatureStrip = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 py-12">

            <h2 className="text-center font-bold text-2xl md:text-4xl text-gray-800 mb-12">
                Why Shop With Us?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">

                {features.map(({ id, title, description, icon: Icon, badgeClass }) => (
                    <div
                        key={id}
                        className="group flex flex-col items-center text-center"
                    >
                        {/* Blob Icon Background */}
                        <div
                            className={`mb-5 flex h-16 w-16 items-center justify-center
                            ${badgeClass}
                            rounded-[58%_42%_48%_52%/48%_55%_45%_52%]
                            transition-transform duration-300
                            group-hover:scale-110 group-hover:rotate-6`}
                        >
                            <Icon className="text-2xl" />
                        </div>

                        <h3 className="text-base md:text-lg font-bold text-gray-800">
                            {title}
                        </h3>

                        <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                            {description}
                        </p>
                    </div>
                ))}

            </div>
        </section>
    );
};

export default FeatureStrip;
