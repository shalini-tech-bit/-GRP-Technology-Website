import React from 'react';
import { useCart } from '../../context/CartContext';
import { ShoppingBag, X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, FileText } from 'lucide-react';

interface CartDrawerProps {
  navigate: (path: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ navigate }) => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    gstAmount,
    shippingAmount,
    grandTotal,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-grp-black border-l border-grp-steel h-full flex flex-col justify-between shadow-2xl animate-slideLeft">
        {/* Header */}
        <div className="p-4 bg-grp-charcoal border-b border-grp-steel flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-grp-red" />
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">YOUR B2B SHOPPING CART</h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-grp-steel/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <ShoppingBag className="w-12 h-12 text-gray-600 mx-auto" />
              <p className="text-gray-400 text-xs">Your shopping cart is currently empty.</p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/products');
                }}
                className="bg-grp-red hover:bg-grp-redHover text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider shadow-glow-red"
              >
                EXPLORE PRODUCTS
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const isCustom = item.product.type === 'CUSTOM_QUOTE_PRODUCT';
              return (
                <div
                  key={item.product.id}
                  className="p-3 bg-grp-charcoal rounded-xl border border-grp-steel flex items-start gap-3 relative"
                >
                  <img
                    src={item.product.mainImage}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-lg object-cover bg-grp-black shrink-0"
                  />
                  <div className="flex-1 overflow-hidden space-y-1">
                    <h4 className="text-white font-bold text-xs truncate">{item.product.name}</h4>
                    <p className="text-[10px] text-gray-400">Material: {item.selectedMaterial || item.product.material}</p>
                    
                    {isCustom ? (
                      <span className="text-[10px] font-bold text-amber-400 block">PRICE ON REQUEST</span>
                    ) : (
                      <span className="text-xs font-extrabold text-white block">
                        ₹{(item.product.price || 0).toLocaleString()} / unit
                      </span>
                    )}

                    {/* Quantity controls */}
                    {!isCustom && (
                      <div className="flex items-center gap-2 pt-1">
                        <div className="flex items-center border border-grp-steel rounded-md bg-grp-black">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 text-gray-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 text-gray-400 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Summary & Checkout Button */}
        {cart.length > 0 && (
          <div className="p-4 bg-grp-charcoal border-t border-grp-steel space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white font-semibold">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Estimated GST (18% B2B)</span>
                <span className="text-white font-semibold">₹{gstAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Freight / Delivery</span>
                <span className="text-white font-semibold">
                  {shippingAmount === 0 ? 'FREE' : `₹${shippingAmount.toLocaleString()}`}
                </span>
              </div>
              <div className="pt-2 border-t border-grp-steel flex justify-between text-sm font-black text-white">
                <span>Grand Total</span>
                <span className="text-grp-red">₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-grp-red hover:bg-grp-redHover text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-glow-red flex items-center justify-center gap-2 transition-all"
            >
              <span>PROCEED TO B2B CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
