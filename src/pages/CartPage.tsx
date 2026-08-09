import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, FileText } from 'lucide-react';

interface CartPageProps {
  navigate: (path: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ navigate }) => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    gstAmount,
    shippingAmount,
    grandTotal,
    clearCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto" />
        <h1 className="text-2xl font-black text-white uppercase">YOUR SHOPPING CART IS EMPTY</h1>
        <p className="text-gray-400 text-xs">Explore standard industrial components or request a custom quote.</p>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => navigate('/products')}
            className="bg-grp-red hover:bg-grp-redHover text-white px-5 py-2.5 rounded-xl font-bold uppercase text-xs shadow-glow-red"
          >
            BROWSE PRODUCTS
          </button>
          <button
            onClick={() => navigate('/quote')}
            className="bg-grp-steel text-white px-5 py-2.5 rounded-xl font-bold uppercase text-xs"
          >
            REQUEST A QUOTE
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8 py-6">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-grp-red">ORDER SUMMARY</span>
        <h1 className="text-3xl font-black text-white tracking-tight uppercase">SHOPPING CART</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => {
            const isCustom = item.product.type === 'CUSTOM_QUOTE_PRODUCT';
            return (
              <div
                key={item.product.id}
                className="p-4 bg-grp-charcoal rounded-xl border border-grp-steel flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 overflow-hidden">
                  <img
                    src={item.product.mainImage}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-xl object-cover bg-grp-black shrink-0"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-grp-red uppercase tracking-wider">
                      {item.product.category}
                    </span>
                    <h3 className="text-white font-bold text-sm leading-snug">{item.product.name}</h3>
                    <p className="text-xs text-gray-400">Material: {item.selectedMaterial || item.product.material}</p>
                    <span className="text-xs font-mono text-gray-500">SKU: {item.product.sku}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 border-grp-steel/50 pt-3 sm:pt-0">
                  {isCustom ? (
                    <span className="text-xs font-bold text-amber-400">PRICE ON REQUEST</span>
                  ) : (
                    <div className="text-right">
                      <span className="text-[10px] text-gray-400 block">UNIT PRICE</span>
                      <span className="text-base font-extrabold text-white">
                        ₹{(item.product.price || 0).toLocaleString()}
                      </span>
                    </div>
                  )}

                  {!isCustom && (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center border border-grp-steel rounded-lg bg-grp-black">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 text-gray-400 hover:text-white"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 text-gray-400 hover:text-white"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-500 hover:text-red-400 p-1.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Total Summary */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-4 shadow-industrial">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-grp-steel pb-2">
              PAYMENT BREAKDOWN
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white font-semibold">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>GST (18% B2B Tax)</span>
                <span className="text-white font-semibold">₹{gstAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping / Freight</span>
                <span className="text-white font-semibold">
                  {shippingAmount === 0 ? 'FREE' : `₹${shippingAmount.toLocaleString()}`}
                </span>
              </div>
              <div className="pt-3 border-t border-grp-steel flex justify-between text-base font-black text-white">
                <span>Grand Total</span>
                <span className="text-grp-red">₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-grp-red hover:bg-grp-redHover text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-glow-red flex items-center justify-center gap-2 transition-all"
            >
              <span>PROCEED TO B2B CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
