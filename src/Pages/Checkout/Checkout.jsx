import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { FiArrowLeft, FiMapPin, FiShoppingBag, FiUser } from "react-icons/fi";
import { RiWhatsappFill } from "react-icons/ri";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useCart } from "../../context/CartContext";
import simg from "../../assets/simg.jpg"
import useAuth from "../../Hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";




const SHIPPING_OPTIONS = [
    { id: "inside_dhaka", label: "ঢাকার ভিতরে (Inside Dhaka)", fee: 50 },
    { id: "outside_dhaka", label: "ঢাকার বাইরে (Outside Dhaka)", fee: 100 },
];

const COUPONS = {
    WEBUY10: { type: "percent", value: 10 },
    SAVE50: { type: "flat", value: 50 },
};

const Checkout = () => {
    const [loading, setLoading] = useState(false);
    const [shippingZone, setShippingZone] = useState("inside_dhaka");
    const [couponInput, setCouponInput] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [couponError, setCouponError] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("cod");

    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const cart = useCart();
    const buyNowItem = useLocation().state?.buyNowItem;

    const items = buyNowItem ? [buyNowItem] : cart.items;
    const subtotal = buyNowItem
        ? buyNowItem.price * buyNowItem.quantity
        : cart.subtotal;
    const clearCart = buyNowItem ? () => { } : cart.clearCart;

    const {
        register,
        setValue,
        handleSubmit,
        clearErrors,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: "",
            mobile: "",
            address: "",
            bkashNumber: "",
            bkashTrxId: "",
        },
    });


    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            setValue("email", user.email || "");
            setValue("name", user.displayName || "");
        }
    }, [user, setValue]);


    const selectedShipping =
        SHIPPING_OPTIONS.find((opt) => opt.id === shippingZone) || SHIPPING_OPTIONS[0];

    const discountAmount = appliedCoupon
        ? appliedCoupon.type === "percent"
            ? Math.round((subtotal * appliedCoupon.value) / 100)
            : Math.min(subtotal, appliedCoupon.value)
        : 0;

    const totalPayable = Math.max(0, subtotal - discountAmount) + selectedShipping.fee;

    const handleApplyCoupon = () => {
        const code = couponInput.trim().toUpperCase();
        if (!code) {
            setCouponError("Please enter a coupon code.");
            return;
        }
        const match = COUPONS[code];
        if (!match) {
            setAppliedCoupon(null);
            setCouponError("Invalid coupon code.");
            return;
        }
        setCouponError("");
        setAppliedCoupon({ code, ...match });
    };

    const handlePlaceOrder = async (data) => {
        if (items.length === 0) return;

        setLoading(true);
        try {
            const orderPayload = {
                customer: {
                    name: data.name.trim(),
                    mobile: data.mobile.trim(),
                    address: data.address.trim(),
                },
                items: items.map((item, index) => ({
                    productId: item.productId,
                    name: item.name,
                    photo: item.photo,
                    label: item.label,
                    price: Number(item.price),
                    quantity: Number(item.quantity),
                    lineTotal: Number(item.price) * Number(item.quantity),
                    key: item.key ?? `${item.productId ?? "item"}::${index}`,
                })),
                subtotal,
                discount: discountAmount,
                coupon: appliedCoupon?.code || null,
                shipment: {
                    zone: selectedShipping.id,
                    label: selectedShipping.label,
                    fee: selectedShipping.fee,
                },
                paymentMethod,
                bkashPayment:
                    paymentMethod === "bkash"
                        ? {
                            agentNumber: "01733758571",
                            senderNumber: data.bkashNumber.trim(),
                            transactionId: data.bkashTrxId.trim(),
                        }
                        : null,
                total: totalPayable,
                status: "pending",
                createdAt: new Date().toISOString(),
            };


            const res = await axiosSecure.post("/orders", orderPayload);

            if (res?.data?.insertedId) {
                await Swal.fire({
                    icon: "success",
                    title: "Order Placed!",
                    text: "Thank you for shopping with WeBuy. We will contact you shortly.",
                    confirmButtonColor: "#197838",
                });
                navigate("/dashboard/my_orders");
                clearCart();
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Order Failed",
                text:
                    error.response?.data?.message ||
                    error.message ||
                    "Could not place order. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <section className="flex min-h-[75vh] items-center justify-center bg-[#f7f8fa] px-4 py-16 font-sans antialiased">
                <div className="w-full max-w-md rounded-3xl border border-slate-200/85 bg-white p-8 text-center shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)]">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-[#197838]">
                        <FiShoppingBag className="h-6 w-6" />
                    </div>
                    <h1 className="text-xl font-bold text-slate-900">Your cart is empty</h1>
                    <p className="mt-1.5 text-sm text-slate-500">
                        Add grocery items to your cart before proceeding to checkout.
                    </p>
                    <Link
                        to="/"
                        className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#197838] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#14632e]"
                    >
                        <FiArrowLeft className="h-4 w-4" />
                        Continue Shopping
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-[#f7f8fa] px-4 py-8 font-sans antialiased sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Checkout
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Enter your delivery details and review your order summary.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit(handlePlaceOrder)}
                    className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
                >
                    {/* Left: Delivery Details Form + Bottom Image */}
                    <div className="space-y-5 lg:col-span-6">
                        <div className="space-y-6 rounded-3xl border border-slate-200/85 bg-white p-6 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)] sm:p-8">
                            <div className="border-b border-slate-200/70 pb-4">
                                <h2 className="text-base font-bold text-slate-900">
                                    Delivery Information
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500">
                                    Cash on delivery &amp; bKash available across Bangladesh
                                </p>
                            </div>


                            {/* Full Name */}
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Full Name
                                </label>

                                <div className="relative">
                                    <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                    <input
                                        type="text"
                                        readOnly
                                        {...register("name")}
                                        placeholder="Your full name"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-100 py-3 pl-10 pr-4 text-sm text-slate-500 cursor-not-allowed outline-none"
                                    />
                                </div>

                                {errors.name && (
                                    <p className="text-xs font-medium text-rose-600">
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>


                            {/* Email */}
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Email
                                </label>

                                <div className="relative">
                                    <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                    <input
                                        type="email"
                                        readOnly
                                        {...register("email")}
                                        placeholder="Your email address"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-100 py-3 pl-10 pr-4 text-sm text-slate-500 cursor-not-allowed outline-none"
                                    />
                                </div>

                                {errors.email && (
                                    <p className="text-xs font-medium text-rose-600">
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>

                            {/* Mobile Number */}
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Mobile Number (WhatsApp)
                                </label>
                                <div className="relative">
                                    <RiWhatsappFill className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />
                                    <input
                                        type="tel"
                                        {...register("mobile", {
                                            required: "Mobile number is required",
                                            pattern: {
                                                value: /^(?:\+?88)?01[3-9]\d{8}$/,
                                                message:
                                                    "Enter a valid Bangladeshi mobile number (e.g. 017XXXXXXXX)",
                                            },
                                        })}
                                        placeholder="e.g. 017123*******"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#3DA25E] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3DA25E]/10"
                                    />
                                </div>
                                {errors.mobile && (
                                    <p className="text-xs font-medium text-rose-600">
                                        {errors.mobile.message}
                                    </p>
                                )}
                            </div>

                            {/* Delivery Address */}
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Full Delivery Address
                                </label>
                                <div className="relative">
                                    <FiMapPin className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                                    <textarea
                                        rows={3}
                                        {...register("address", {
                                            required: "Delivery address is required",
                                            validate: (v) =>
                                                v.trim().length >= 6 ||
                                                "Please enter a complete delivery address",
                                        })}
                                        placeholder="House, road, area, district..."
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#3DA25E] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3DA25E]/10"
                                    />
                                </div>
                                {errors.address && (
                                    <p className="text-xs font-medium text-rose-600">
                                        {errors.address.message}
                                    </p>
                                )}
                            </div>

                            {/* Shipment */}
                            <div className="space-y-2.5 border-t border-slate-200/70 pt-3.5 text-sm">
                                <div className="flex items-center justify-between">
                                    <span className="font-medium text-slate-600">Shipment</span>
                                    <span className="text-xs font-semibold text-[#197838]">
                                        ৳{selectedShipping.fee.toFixed(2)}
                                    </span>
                                </div>

                                <div role="radiogroup" aria-label="Shipment zone" className="flex flex-col gap-2">
                                    {SHIPPING_OPTIONS.map((opt) => {
                                        const isSelected = shippingZone === opt.id;

                                        return (
                                            <label
                                                key={opt.id}
                                                className={`flex cursor-pointer items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-xs transition-all ${isSelected
                                                        ? "border-[#197838] bg-emerald-50/70 text-[#14632e] ring-1 ring-[#197838]/20"
                                                        : "border-slate-200/90 bg-slate-50/50 text-slate-700 hover:border-slate-300 hover:bg-white"
                                                    }`}
                                            >
                                                <div className="flex min-w-0 items-center gap-2">
                                                    <input
                                                        type="radio"
                                                        name="shipmentZone"
                                                        checked={isSelected}
                                                        onChange={() => setShippingZone(opt.id)}
                                                        className="h-3.5 w-3.5 shrink-0 accent-[#197838]"
                                                    />
                                                    <span className="truncate font-medium">{opt.label}</span>
                                                </div>

                                                <span
                                                    className={`shrink-0 font-bold ${isSelected ? "text-[#197838]" : "text-slate-900"
                                                        }`}
                                                >
                                                    ৳{opt.fee.toFixed(2)}
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Hidden on small screens, visible from lg upward */}
                        <div className="hidden overflow-hidden rounded-3xl border border-slate-200/85 bg-white shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)] lg:block">
                            <img
                                src={simg}
                                alt="WeBuy delivery banner"
                                className="h- w-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Right: Your Order + Coupon + Payment */}
                    <div className="space-y-4 lg:col-span-5">
                        {/* Order Card */}
                        <div className="space-y-4 rounded-3xl border border-slate-200/85 bg-white p-6 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)]">
                            <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
                                <h2 className="text-base font-bold text-[#197838]">
                                    Your Order
                                </h2>
                            </div>

                            <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                                {items.map((item, index) => {
                                    const unitPrice = Number(item.price || 0);
                                    const qty = Number(item.quantity || 1);
                                    const itemKey =
                                        item.key ??
                                        `${item.productId ?? "item"}::${item.label ?? "default"}::${index}`;

                                    return (
                                        <div
                                            key={itemKey}
                                            className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3"
                                        >
                                            <img
                                                src={item.photo}
                                                alt={item.name}
                                                className="h-14 w-14 shrink-0 rounded-xl border border-slate-200/70 bg-white object-cover"
                                            />
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold text-slate-900">
                                                    {item.name}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {item.label ? `${item.label} · ` : ""}× {qty}
                                                </p>
                                            </div>
                                            <span className="shrink-0 text-sm font-semibold text-slate-900">
                                                ৳{(unitPrice * qty).toLocaleString("en-BD", {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                })}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-200/70 pt-3 text-sm">
                                <span className="font-medium text-slate-600">Subtotal</span>
                                <span className="font-semibold text-slate-800">
                                    ৳{subtotal.toLocaleString("en-BD", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}
                                </span>
                            </div>

                            {discountAmount > 0 && (
                                <div className="flex items-center justify-between text-sm text-[#197838]">
                                    <span>Coupon ({appliedCoupon.code})</span>
                                    <span className="font-semibold">
                                        −৳{discountAmount.toLocaleString("en-BD", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </span>
                                </div>
                            )}

                            <div className="flex items-center justify-between border-t border-slate-200/70 pt-3.5 text-base font-bold text-slate-900">
                                <span>Total</span>
                                <span className="text-[#197838]">
                                    ৳{totalPayable.toLocaleString("en-BD", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}
                                </span>
                            </div>
                        </div>

                        {/* Coupon Card */}
                        <div className="space-y-2.5 rounded-3xl border border-slate-200/85 bg-white p-5 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.06)]">
                            <div>
                                <p className="text-sm font-semibold text-slate-800">
                                    Have a coupon?
                                </p>
                                <p className="mt-0.5 text-xs text-slate-500">
                                    If you have a coupon code, please apply it below.
                                </p>
                            </div>

                            <div className="flex gap-2.5">
                                <input
                                    type="text"
                                    value={couponInput}
                                    onChange={(e) => setCouponInput(e.target.value)}
                                    placeholder="Coupon code"
                                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3DA25E] focus:bg-white focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={handleApplyCoupon}
                                    className="cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-amber-500"
                                >
                                    Apply
                                </button>
                            </div>

                            {couponError && (
                                <p className="text-xs font-medium text-rose-600">
                                    {couponError}
                                </p>
                            )}
                        </div>

                        {/* Payment Method Card */}
                        <div className="space-y-3 rounded-3xl border border-slate-200/85 bg-white p-5 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.06)]">
                            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-slate-800">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="cod"
                                    checked={paymentMethod === "cod"}
                                    onChange={() => {
                                        setPaymentMethod("cod");
                                        clearErrors(["bkashNumber", "bkashTrxId"]);
                                    }}
                                    className="h-4 w-4 accent-[#197838]"
                                />
                                <span>Cash on delivery</span>
                            </label>

                            {paymentMethod === "cod" && (
                                <div className="rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
                                    Pay with cash upon delivery.
                                </div>
                            )}

                            <label className="flex cursor-pointer items-center gap-2.5 border-t border-slate-100 pt-3 text-sm font-semibold text-slate-800">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="bkash"
                                    checked={paymentMethod === "bkash"}
                                    onChange={() => setPaymentMethod("bkash")}
                                    className="h-4 w-4 accent-[#197838]"
                                />
                                <span className="inline-flex items-center gap-1.5">
                                    bKash
                                    <span className="rounded bg-[#E2136E]/10 px-1.5 py-0.5 text-[11px] font-bold text-[#E2136E]">
                                        bKash
                                    </span>
                                </span>
                            </label>

                            {paymentMethod === "bkash" && (
                                <div className="space-y-4 rounded-2xl border border-slate-200/75 bg-slate-50/80 p-4">
                                    <p className="text-xs leading-relaxed text-slate-600">
                                        Please complete your bKash payment at first, then fill up the form below.
                                    </p>

                                    <p className="text-xs font-semibold text-slate-800">
                                        bKash Agent Number :{" "}
                                        <span className="select-all font-bold text-[#E2136E]">
                                            01733758571
                                        </span>
                                    </p>

                                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                                        <div className="grid grid-cols-1 border-b border-slate-200 sm:grid-cols-[150px_1fr]">
                                            <label
                                                htmlFor="bkashNumber"
                                                className="flex items-center bg-slate-50/60 px-3.5 py-3 text-xs font-semibold text-slate-700 sm:border-r sm:border-slate-200"
                                            >
                                                bKash Number
                                            </label>
                                            <div className="p-2.5">
                                                <input
                                                    id="bkashNumber"
                                                    type="tel"
                                                    {...register("bkashNumber", {
                                                        required:
                                                            paymentMethod === "bkash"
                                                                ? "Your bKash number is required"
                                                                : false,
                                                        pattern:
                                                            paymentMethod === "bkash"
                                                                ? {
                                                                    value: /^(?:\+?88)?01[3-9]\d{8}$/,
                                                                    message: "Enter a valid 11-digit bKash number",
                                                                }
                                                                : undefined,
                                                    })}
                                                    placeholder="017XXXXXXXX"
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-300 focus:border-[#E2136E] focus:outline-none focus:ring-2 focus:ring-[#E2136E]/15"
                                                />
                                                {errors.bkashNumber && (
                                                    <p className="mt-1 text-[11px] font-medium text-rose-600">
                                                        {errors.bkashNumber.message}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-[150px_1fr]">
                                            <label
                                                htmlFor="bkashTrxId"
                                                className="flex items-center bg-slate-50/60 px-3.5 py-3 text-xs font-semibold leading-snug text-slate-700 sm:border-r sm:border-slate-200"
                                            >
                                                bKash Transaction ID
                                            </label>
                                            <div className="p-2.5">
                                                <input
                                                    id="bkashTrxId"
                                                    type="text"
                                                    {...register("bkashTrxId", {
                                                        required:
                                                            paymentMethod === "bkash"
                                                                ? "bKash Transaction ID is required"
                                                                : false,
                                                        validate: (v) =>
                                                            paymentMethod !== "bkash" ||
                                                            v.trim().length >= 6 ||
                                                            "Enter a valid Transaction ID",
                                                    })}
                                                    placeholder="8N7A6D5EE7M"
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm uppercase text-slate-900 placeholder:text-slate-300 focus:border-[#E2136E] focus:outline-none focus:ring-2 focus:ring-[#E2136E]/15"
                                                />
                                                {errors.bkashTrxId && (
                                                    <p className="mt-1 text-[11px] font-medium text-rose-600">
                                                        {errors.bkashTrxId.message}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="mt-2 w-full cursor-pointer rounded-xl bg-[#197838] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14632e] disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]"
                            >
                                {loading ? "Placing Order..." : "Confirm Order"}
                            </button>
                        </div>
                    </div>
                </form>

            </div>
        </section>
    );
};

export default Checkout;
