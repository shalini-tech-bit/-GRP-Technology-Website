import React, { useState } from 'react';
import { useQuote } from '../context/QuoteContext';
import { useOrder } from '../context/OrderContext';
import { PRODUCTS_DATA } from '../data/productsData';
import { Product, QuoteStatus, OrderStatus } from '../types';
import {
  Shield,
  Package,
  FileText,
  Users,
  DollarSign,
  TrendingUp,
  Edit,
  CheckCircle,
  Clock,
  Plus,
  Search,
  Eye,
  Send,
  Upload,
} from 'lucide-react';

interface AdminDashboardPageProps {
  navigate: (path: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ navigate }) => {
  const { quotes, updateQuoteStatus } = useQuote();
  const { orders, updateOrderStatus } = useOrder();

  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'QUOTES' | 'ORDERS' | 'PRODUCTS'>('OVERVIEW');
  const [selectedQuoteId, setSelectedQuoteId] = useState<string | null>(null);

  // Quote approval form fields
  const [quotedPriceInput, setQuotedPriceInput] = useState<number>(150000);
  const [gstRateInput, setGstRateInput] = useState<number>(18);
  const [shippingInput, setShippingInput] = useState<number>(2500);

  const selectedQuote = quotes.find((q) => q.id === selectedQuoteId);

  const totalRevenue = orders.reduce((sum, o) => sum + o.grandTotal, 0);

  const handleApproveQuote = (quoteId: string) => {
    const gst = Math.round(quotedPriceInput * (gstRateInput / 100));
    const total = quotedPriceInput + gst + shippingInput;

    updateQuoteStatus(quoteId, 'QUOTE SENT', {
      quotedPrice: quotedPriceInput,
      gstRate: gstRateInput,
      gstAmount: gst,
      shippingAmount: shippingInput,
      totalAmount: total,
      validUntil: '2026-08-30',
    });

    setSelectedQuoteId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-grp-charcoal p-6 rounded-2xl border border-grp-steel shadow-industrial">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-grp-red/20 text-grp-red border border-grp-red/50">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase">GRP ADMIN PORTAL</h1>
            <p className="text-xs text-gray-400">Order, Quotation & Configurable Tax Management</p>
          </div>
        </div>

        <button
          onClick={() => navigate('/products')}
          className="bg-grp-steel text-white px-4 py-2 rounded-xl text-xs font-bold uppercase hover:bg-grp-steel/80"
        >
          VIEW PUBLIC WEBSITE
        </button>
      </div>

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-grp-charcoal rounded-xl border border-grp-steel space-y-1">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase">TOTAL REVENUE</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl font-black text-white">₹{totalRevenue.toLocaleString()}</span>
        </div>

        <div className="p-5 bg-grp-charcoal rounded-xl border border-grp-steel space-y-1">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase">PENDING QUOTES</span>
            <FileText className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-2xl font-black text-amber-400">{quotes.filter((q) => q.status !== 'APPROVED').length}</span>
        </div>

        <div className="p-5 bg-grp-charcoal rounded-xl border border-grp-steel space-y-1">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase">ACTIVE ORDERS</span>
            <Package className="w-4 h-4 text-grp-red" />
          </div>
          <span className="text-2xl font-black text-white">{orders.length}</span>
        </div>

        <div className="p-5 bg-grp-charcoal rounded-xl border border-grp-steel space-y-1">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase">CATALOGUE ITEMS</span>
            <TrendingUp className="w-4 h-4 text-blue-400" />
          </div>
          <span className="text-2xl font-black text-white">{PRODUCTS_DATA.length}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-grp-steel pb-2">
        {(['OVERVIEW', 'QUOTES', 'ORDERS', 'PRODUCTS'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
              activeTab === tab
                ? 'bg-grp-red text-white shadow-glow-red'
                : 'bg-grp-charcoal text-gray-300 hover:bg-grp-steel'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab: Quotes Management */}
      {activeTab === 'QUOTES' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white uppercase">CUSTOM QUOTATION MANAGEMENT</h2>
          
          <div className="space-y-3">
            {quotes.map((quote) => (
              <div key={quote.id} className="p-5 bg-grp-charcoal rounded-xl border border-grp-steel space-y-3">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <span className="text-[10px] text-gray-400 font-mono">ID: {quote.id} • {quote.createdAt}</span>
                    <h3 className="text-white font-bold text-sm">{quote.productName}</h3>
                    <p className="text-xs text-gray-300">Customer: {quote.customerName} ({quote.companyName}) • {quote.phone}</p>
                  </div>

                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded border uppercase ${
                    quote.status === 'QUOTE SENT'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-600/50'
                      : 'bg-amber-950 text-amber-300 border-amber-600/50'
                  }`}>
                    {quote.status}
                  </span>
                </div>

                <div className="text-xs text-gray-300 bg-grp-black p-3 rounded-lg border border-grp-steel space-y-1">
                  <p><strong>Technical Specs:</strong> {quote.technicalRequirements || 'Available as per customer requirement'}</p>
                  <p><strong>Material:</strong> {quote.material} • <strong>Quantity:</strong> {quote.quantity}</p>
                  {quote.drawingFile && (
                    <p className="text-emerald-400 font-semibold">
                      📁 Attached CAD File: {quote.drawingFile.fileName} ({quote.drawingFile.fileSize})
                    </p>
                  )}
                </div>

                {quote.status !== 'QUOTE SENT' ? (
                  <button
                    onClick={() => setSelectedQuoteId(quote.id)}
                    className="bg-grp-red hover:bg-grp-redHover text-white px-4 py-2 rounded-lg text-xs font-bold uppercase shadow-glow-red"
                  >
                    ASSIGN B2B PRICE & GST RATE
                  </button>
                ) : (
                  <div className="text-xs text-emerald-400 font-bold">
                    Quoted Total: ₹{quote.totalAmount?.toLocaleString()} (GST {quote.gstRate}%: ₹{quote.gstAmount?.toLocaleString()})
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quote Pricing Modal */}
          {selectedQuote && (
            <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
              <div className="bg-grp-black border border-grp-steel p-6 rounded-2xl max-w-lg w-full space-y-4">
                <h3 className="text-white font-bold text-base">Assign Quote Price & GST Rate for {selectedQuote.id}</h3>
                
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-gray-300 block mb-1">Base Price (Excluding Tax) ₹</label>
                    <input
                      type="number"
                      value={quotedPriceInput}
                      onChange={(e) => setQuotedPriceInput(parseFloat(e.target.value) || 0)}
                      className="w-full bg-grp-charcoal border border-grp-steel rounded-lg px-3 py-2 text-white"
                    />
                  </div>

                  <div>
                    <label className="text-gray-300 block mb-1">Configurable GST Rate %</label>
                    <select
                      value={gstRateInput}
                      onChange={(e) => setGstRateInput(parseFloat(e.target.value) || 0)}
                      className="w-full bg-grp-charcoal border border-grp-steel rounded-lg px-3 py-2 text-white"
                    >
                      <option value={18}>18% Standard GST</option>
                      <option value={12}>12% Reduced GST</option>
                      <option value={5}>5% Concessional GST</option>
                      <option value={0}>0% Exempt / SEZ Export</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-300 block mb-1">Freight / Shipping Charge ₹</label>
                    <input
                      type="number"
                      value={shippingInput}
                      onChange={(e) => setShippingInput(parseFloat(e.target.value) || 0)}
                      className="w-full bg-grp-charcoal border border-grp-steel rounded-lg px-3 py-2 text-white"
                    />
                  </div>

                  <div className="p-3 bg-grp-charcoal rounded-lg text-gray-300">
                    <p>GST ({gstRateInput}%): ₹{Math.round(quotedPriceInput * (gstRateInput / 100)).toLocaleString()}</p>
                    <p className="text-white font-bold text-sm mt-1">
                      Total Customer Payable: ₹{(quotedPriceInput + Math.round(quotedPriceInput * (gstRateInput / 100)) + shippingInput).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={() => setSelectedQuoteId(null)}
                    className="px-4 py-2 rounded-lg bg-grp-steel text-gray-300 text-xs font-bold"
                  >
                    CANCEL
                  </button>
                  <button
                    onClick={() => handleApproveQuote(selectedQuote.id)}
                    className="px-5 py-2 rounded-lg bg-grp-red text-white text-xs font-bold uppercase shadow-glow-red"
                  >
                    SEND APPROVED QUOTE
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Orders Management */}
      {activeTab === 'ORDERS' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white uppercase">ORDER FULFILLMENT & TRACKING STATUS</h2>
          
          {orders.map((order) => (
            <div key={order.id} className="p-5 bg-grp-charcoal rounded-xl border border-grp-steel space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-white font-bold text-sm">{order.id} - {order.companyName}</h3>
                  <p className="text-xs text-gray-400">Total: ₹{order.grandTotal.toLocaleString()} • Status: <strong className="text-grp-red">{order.orderStatus}</strong></p>
                </div>
                <select
                  value={order.orderStatus}
                  onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                  className="bg-grp-black border border-grp-steel text-xs font-bold text-white px-3 py-1.5 rounded-lg"
                >
                  {[
                    'Order Received',
                    'Payment Confirmed',
                    'Under Review',
                    'In Production',
                    'Quality Check',
                    'Packed',
                    'Dispatched',
                    'In Transit',
                    'Delivered',
                  ].map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Overview / Products */}
      {(activeTab === 'OVERVIEW' || activeTab === 'PRODUCTS') && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white uppercase">MANAGE PRODUCT CATALOGUE ({PRODUCTS_DATA.length} ITEMS)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRODUCTS_DATA.map((p) => (
              <div key={p.id} className="p-4 bg-grp-charcoal rounded-xl border border-grp-steel space-y-2">
                <span className="text-[10px] font-bold text-grp-red uppercase">{p.category}</span>
                <h4 className="text-white font-bold text-xs truncate">{p.name}</h4>
                <p className="text-[11px] text-gray-400">SKU: {p.sku} • Configurable GST: {p.gstRate}%</p>
                <div className="pt-2 flex justify-between items-center">
                  <span className="text-xs font-bold text-white">{p.price ? `₹${p.price.toLocaleString()}` : 'PRICE ON REQUEST'}</span>
                  <button
                    onClick={() => navigate(`/product/${p.id}`)}
                    className="text-[10px] font-bold text-grp-red hover:underline"
                  >
                    VIEW PRODUCT
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
