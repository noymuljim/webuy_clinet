import { useEffect } from "react";
import { Link } from "react-router";
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2, FiX } from "react-icons/fi";

const CartDrawer = ({
    isOpen,
    onClose,
    items = [],
    onIncrement,
    onDecrement,
    onRemove,
    onClear,
}) => {
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose?.();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    const subtotal = items.reduce(
        (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
        0
    );

    return (
        <div
            className={`fixed inset-0 z-50 flex justify-end transition-[visibility] duration-300 ${
                isOpen ? "visible" : "invisible"
            }`}
        >
            {/* Backdrop */}
            <div
                onClick={onClose}
                className={`fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0"
                }`}
            />

            {/* Drawer Panel */}
            <aside
                aria-label="Shopping cart"
                className={`relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
                    isOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#197838]">
                            <FiShoppingBag className="h-4 w-4" />
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-slate-900">
                                Your Cart
                            </h2>
                            <p className="text-xs text-slate-500">
                                {items.length} {items.length === 1 ? "item" : "items"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {items.length > 0 && onClear && (
                            <button
                                type="button"
                                onClick={onClear}
                                className="cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                            >
                                Clear
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close cart"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                        >
                            <FiX className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Items */}
                <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
                    {items.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center py-12">
                            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                <FiShoppingBag className="h-6 w-6" />
                            </div>
                            <p className="text-sm font-semibold text-slate-800">
                                Your cart is empty
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                Add grocery items or variants to get started.
                            </p>
                        </div>
                    ) : (
                        items.map((item, idx) => {
                            const key = item.id ?? `${item.name}-${item.label ?? idx}`;
                            const qty = Number(item.quantity || 1);
                            const price = Number(item.price || 0);

                            return (
                                <div
                                    key={key}
                                    className="flex gap-3.5 rounded-2xl border border-slate-200/85 bg-slate-50/50 p-3"
                                >
                                    <img
                                        src={item.photo}
                                        alt={item.name}
                                        className="h-16 w-16 shrink-0 rounded-xl border border-slate-200/70 bg-white object-cover"
                                    />

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className="truncate text-sm font-semibold text-slate-900">
                                                {item.name}
                                            </h3>
                                            <button
                                                type="button"
                                                onClick={() => onRemove?.(item, idx)}
                                                aria-label="Remove item"
                                                className="cursor-pointer text-slate-400 hover:text-rose-600"
                                            >
                                                <FiTrash2 className="h-4 w-4" />
                                            </button>
                                        </div>

                                        {item.label && (
                                            <p className="text-xs text-slate-500">
                                                {item.label}
                                            </p>
                                        )}

                                        <div className="mt-2.5 flex items-center justify-between">
                                            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                                                <button
                                                    type="button"
                                                    onClick={() => onDecrement?.(item, idx)}
                                                    aria-label="Decrease quantity"
                                                    className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-50"
                                                >
                                                    <FiMinus className="h-3 w-3" />
                                                </button>
                                                <span className="px-2.5 text-xs font-semibold text-slate-900">
                                                    {qty}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => onIncrement?.(item, idx)}
                                                    aria-label="Increase quantity"
                                                    className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-50"
                                                >
                                                    <FiPlus className="h-3 w-3" />
                                                </button>
                                            </div>

                                            <span className="text-sm font-bold text-slate-900">
                                                ৳{(price * qty).toLocaleString("en-BD")}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="border-t border-slate-200/80 bg-slate-50/70 px-5 py-4 space-y-3">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-600">Subtotal</span>
                            <span className="text-base font-bold text-slate-900">
                                ৳{subtotal.toLocaleString("en-BD")}
                            </span>
                        </div>

                        <Link
                            to="/checkout"
                            onClick={onClose}
                            className="flex w-full items-center justify-center rounded-xl bg-[#197838] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14632e]"
                        >
                            Proceed to Checkout
                        </Link>
                    </div>
                )}
            </aside>
        </div>
    );
};

export default CartDrawer;