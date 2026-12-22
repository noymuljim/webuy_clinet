import { FiShoppingBag } from "react-icons/fi";

const CartTab = ({ itemCount = 0, subtotal = 0, onOpen }) => {
    return (
        <button
            type="button"
            onClick={onOpen}
            aria-label={`Open cart with ${itemCount} items`}
            className="fixed right-0 top-1/2 z-40 flex w-[76px] -translate-y-1/2 cursor-pointer flex-col overflow-hidden rounded-l-2xl border border-r-0 border-slate-200/90 bg-white shadow-[-8px_12px_28px_-10px_rgba(15,23,42,0.22)] transition-all hover:w-[82px] active:scale-[0.98]"
        >
            {/* Top accent block (matches screenshot) */}
            <div className="flex flex-col items-center justify-center gap-1 bg-[#197838] px-2 py-3 text-white">
                <FiShoppingBag className="h-5 w-5 stroke-[2.2]" />
                <span className="text-xs font-semibold leading-tight">
                    {itemCount} {itemCount === 1 ? "Item" : "Items"}
                </span>
            </div>

            {/* Bottom subtotal strip */}
            <div className="bg-white px-1.5 py-2 text-center">
                <span className="block text-xs font-bold tracking-tight text-[#197838]">
                    ৳{Number(subtotal || 0).toFixed(2)}
                </span>
            </div>
        </button>
    );
};

export default CartTab;
