import CartTab from "./CartTab";
import CartDrawer from "./CartDrawer";
import { useCart } from "../../context/CartContext";
const StorefrontCart = () => {
    const {
        items,
        itemCount,
        subtotal,
        changeQuantity,
        removeItem,
        clearCart,
        isOpen,
        openCart,
        closeCart,
    } = useCart();

    return (
        <>
            <CartTab itemCount={itemCount} subtotal={subtotal} onOpen={openCart} />

            <CartDrawer
                isOpen={isOpen}
                onClose={closeCart}
                items={items}
                onIncrement={(item) => changeQuantity(item.id, 1)}
                onDecrement={(item) => changeQuantity(item.id, -1)}
                onRemove={(item) => removeItem(item.id)}
                onClear={clearCart}
            />
        </>
    );
};

export default StorefrontCart;