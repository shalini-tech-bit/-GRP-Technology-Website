import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { COMPANY_INFO } from '../data/companyInfo';
import { CreditCard, CheckCircle2, ShieldCheck, FileText, ArrowRight, Building, Info } from 'lucide-react';

interface CheckoutPageProps {
  navigate: (path: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ navigate }) => {
  const { cart, subtotal, gstAmount, shippingAmount, grandTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { createOrder } = useOrder();

  const [name, setName] = useState(user?.name || '');
  const [company, setCompany] = useState(user?.companyName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || COMPANY_INFO.phone);
  const [gstin, setGstin] = useState(user?.gstin || '');

  const [address, setAddress] = useState(user?.address?.address || '');
  const [city, setCity] = useState(user?.address?.city || 'Ludhiana');
  const [state, setState] = useState(user?.address?.state || 'Punjab');
  const [pincode, setPincode] = useState(user?.address?.pincode || '141010');
  const [country] = useState('India');

  const [sameAsBilling, setSameAsBilling] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'RAZORPAY_UPI' | 'NET_BANKING' | 'CORPORATE_PO'>('RAZORPAY_UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const newId = createOrder({
        customerName: name,
        companyName: company,
        email,
        phone,
        gstin,
        shippingAddress: { address, city, state, pincode, country },
        billingAddress: { address, city, state, pincode, country },
        items: cart,
        subtotal,
        gstAmount,
        shippingAmount,
        grandTotal,
        paymentMethod: paymentMethod === 'RAZORPAY_UPI' ? 'Razorpay UPI / Cards (Integration Mode)' : 'Corporate NetBanking',
        paymentMode: 'RAZORPAY_TEST_MODE',
        paymentStatus: 'PAID',
      });

      setIsProcessing(false);
      clearCart();
      setCompletedOrderId(newId);
    }, 1500);
  };

  if (completedOrderId) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-black text-white uppercase">ORDER CONFIRMED & INVOICE GENERATED!</h1>
          <p className="text-gray-300 text-sm">
            Thank you for placing your B2B order with GRP Technology Solution.
          </p>
          <div className="inline-block bg-grp-black px-4 py-2 rounded-xl border border-grp-steel font-mono text-xs text-grp-red font-bold">
            ORDER ID: {completedOrderId}
          </div>
        </div>

        {/* GST Invoice Details Summary Card */}
        <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel text-left space-y-4">
          <div className="flex justify-between items-center border-b border-grp-steel pb-3">
            <div>
              <h3 className="text-white font-bold text-sm">GRP TECHNOLOGY SOLUTION GST INVOICE</h3>
              <p className="text-gray-400 text-xs">Focal Point, Ludhiana, Punjab</p>
            </div>
            <span className="bg-emerald-950 text-emerald-400 border border-emerald-600/40 text-[10px] font-bold px-2.5 py-1 rounded">
              RAZORPAY INTEGRATION MODE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-gray-400 block">Billed To:</span>
              <span className="text-white font-bold block">{company}</span>
              {gstin && <span className="text-gray-300 block">GSTIN: {gstin}</span>}
            </div>
            <div>
              <span className="text-gray-400 block">Grand Total Paid:</span>
              <span className="text-grp-red font-black text-base block">₹{grandTotal.toLocaleString()}</span>
              <span className="text-gray-400 text-[10px] block">(Includes GST: ₹{gstAmount.toLocaleString()})</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 pt-4">
          <button
            onClick={() => navigate(`/order-tracking?orderId=${completedOrderId}`)}
            className="bg-grp-red hover:bg-grp-redHover text-white px-6 py-3 rounded-xl font-bold uppercase text-xs shadow-glow-red"
          >
            TRACK SHIPMENT TIMELINE
          </button>
          <button
            onClick={() => navigate('/products')}
            className="bg-grp-steel text-white px-6 py-3 rounded-xl font-bold uppercase text-xs"
          >
            CONTINUE SHOPPING
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8 py-6">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-grp-red">SECURE B2B CHECKOUT</span>
        <h1 className="text-3xl font-black text-white tracking-tight uppercase">CHECKOUT & INVOICING</h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Details */}
        <div className="lg:col-span-8 space-y-6">
          {/* Customer & GST Details */}
          <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-4">
            <h3 className="text-xs font-bold text-grp-red uppercase tracking-wider border-b border-grp-steel pb-2">
              1. CUSTOMER & GSTIN INFORMATION
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="text-gray-300 font-semibold block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Engineering Enterprises"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">GSTIN Number (For Tax Invoice - Optional)</label>
                <input
                  type="text"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  placeholder="Enter GSTIN (Optional)"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-4">
            <h3 className="text-xs font-bold text-grp-red uppercase tracking-wider border-b border-grp-steel pb-2">
              2. SHIPPING ADDRESS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="text-gray-300 font-semibold block mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Industrial Area / Delivery Address"
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">State *</label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">Pincode *</label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="sameAddr"
                checked={sameAsBilling}
                onChange={(e) => setSameAsBilling(e.target.checked)}
                className="accent-grp-red"
              />
              <label htmlFor="sameAddr" className="text-xs text-gray-300">
                Billing address same as shipping address
              </label>
            </div>
          </div>

          {/* Payment Selection */}
          <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-4">
            <h3 className="text-xs font-bold text-grp-red uppercase tracking-wider border-b border-grp-steel pb-2">
              3. INDIAN PAYMENT GATEWAY ARCHITECTURE
            </h3>

            {/* Note on secure integration mode */}
            <div className="p-3 bg-grp-black rounded-xl border border-grp-steel text-[11px] text-gray-400 flex items-center gap-2">
              <Info className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Razorpay Integration / Test Mode. Production keys configured server-side via environment variables.</span>
            </div>

            <div className="space-y-3">
              <label
                onClick={() => setPaymentMethod('RAZORPAY_UPI')}
                className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'RAZORPAY_UPI'
                    ? 'border-grp-red bg-grp-red/10'
                    : 'border-grp-steel bg-grp-black'
                }`}
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-grp-red" />
                  <div>
                    <span className="text-white font-bold text-xs block">Razorpay B2B Gateway (UPI / Credit Card / NetBanking)</span>
                    <span className="text-gray-400 text-[10px]">Test Integration Mode active</span>
                  </div>
                </div>
                <input type="radio" checked={paymentMethod === 'RAZORPAY_UPI'} readOnly className="accent-grp-red" />
              </label>

              <label
                onClick={() => setPaymentMethod('NET_BANKING')}
                className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'NET_BANKING'
                    ? 'border-grp-red bg-grp-red/10'
                    : 'border-grp-steel bg-grp-black'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Building className="w-5 h-5 text-grp-red" />
                  <div>
                    <span className="text-white font-bold text-xs block">Corporate NetBanking (HDFC / ICICI / SBI)</span>
                    <span className="text-gray-400 text-[10px]">Direct B2B bank transfer</span>
                  </div>
                </div>
                <input type="radio" checked={paymentMethod === 'NET_BANKING'} readOnly className="accent-grp-red" />
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary & Submit Button */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-4 shadow-industrial sticky top-24">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-grp-steel pb-2">
              ORDER SUMMARY
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white font-semibold">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Total GST</span>
                <span className="text-white font-semibold">₹{gstAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Freight / Shipping</span>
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
              type="submit"
              disabled={isProcessing || cart.length === 0}
              className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-wider shadow-glow-red flex items-center justify-center gap-2 transition-all ${
                isProcessing ? 'bg-grp-steel text-gray-400 cursor-not-allowed' : 'bg-grp-red hover:bg-grp-redHover text-white'
              }`}
            >
              {isProcessing ? 'PROCESSING PAYMENT...' : 'PLACE ORDER (TEST INTEGRATION MODE)'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
