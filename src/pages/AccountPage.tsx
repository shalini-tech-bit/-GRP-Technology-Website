import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { useQuote } from '../context/QuoteContext';
import { COMPANY_INFO } from '../data/companyInfo';
import { User, Package, FileText, MapPin, Shield, LogOut, CheckCircle2, Clock, FileCheck, Lock, UserPlus } from 'lucide-react';

interface AccountPageProps {
  navigate: (path: string) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({ navigate }) => {
  const { user, login, register, logout } = useAuth();
  const { orders } = useOrder();
  const { quotes } = useQuote();

  const [activeTab, setActiveTab] = useState<'PROFILE' | 'ORDERS' | 'QUOTES'>('ORDERS');
  const [authMode, setAuthMode] = useState<'SIGN_IN' | 'REGISTER'>('SIGN_IN');

  // Form states for login / registration
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regGstin, setRegGstin] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) return;
    login(loginEmail, loginPassword);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regCompany || !regEmail || !regPhone) return;
    register(regName, regCompany, regEmail, regPhone, regGstin);
  };

  // If no customer is logged in, present a clean real authentication system
  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-12 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-grp-charcoal border border-grp-steel flex items-center justify-center mx-auto text-grp-red shadow-industrial">
            <User className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white uppercase">CUSTOMER PORTAL</h1>
          <p className="text-gray-300 text-xs">Sign in to view your orders, quotes and account.</p>
        </div>

        {/* Mode Switcher */}
        <div className="flex bg-grp-charcoal p-1 rounded-xl border border-grp-steel text-xs font-bold uppercase">
          <button
            onClick={() => setAuthMode('SIGN_IN')}
            className={`flex-1 py-2 rounded-lg transition-all ${
              authMode === 'SIGN_IN'
                ? 'bg-grp-red text-white shadow-glow-red'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            SIGN IN
          </button>
          <button
            onClick={() => setAuthMode('REGISTER')}
            className={`flex-1 py-2 rounded-lg transition-all ${
              authMode === 'REGISTER'
                ? 'bg-grp-red text-white shadow-glow-red'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            CREATE ACCOUNT
          </button>
        </div>

        {/* Sign In Form */}
        {authMode === 'SIGN_IN' ? (
          <form onSubmit={handleLoginSubmit} className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-4 shadow-2xl">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-300 block">Email Address *</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-300 block">Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-grp-red"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-grp-red hover:bg-grp-redHover text-white py-3 rounded-xl font-bold uppercase text-xs shadow-glow-red transition-all"
            >
              SIGN IN TO MY ACCOUNT
            </button>
          </form>
        ) : (
          /* Create Account Form */
          <form onSubmit={handleRegisterSubmit} className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel space-y-4 shadow-2xl text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-gray-300 block">Full Name *</label>
              <input
                type="text"
                required
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="e.g. Vikram Singh"
                className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-gray-300 block">Company Name *</label>
              <input
                type="text"
                required
                value={regCompany}
                onChange={(e) => setRegCompany(e.target.value)}
                placeholder="e.g. Punjab Stamping Enterprises"
                className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-gray-300 block">Email Address *</label>
              <input
                type="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-gray-300 block">Phone Number *</label>
              <input
                type="tel"
                required
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-gray-300 block">GSTIN Number (Optional)</label>
              <input
                type="text"
                value={regGstin}
                onChange={(e) => setRegGstin(e.target.value)}
                placeholder="22AAAAA0000A1Z5"
                className="w-full bg-grp-black border border-grp-steel rounded-lg px-3 py-2 text-white focus:outline-none focus:border-grp-red"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-grp-red hover:bg-grp-redHover text-white py-3 rounded-xl font-bold uppercase text-xs shadow-glow-red transition-all"
            >
              CREATE CUSTOMER ACCOUNT
            </button>
          </form>
        )}
      </div>
    );
  }

  // Real logged-in customer portal
  const userOrders = orders.filter((o) => o.email.toLowerCase() === user.email.toLowerCase());
  const userQuotes = quotes.filter((q) => q.email.toLowerCase() === user.email.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8 py-6">
      {/* Account Header */}
      <div className="bg-grp-charcoal p-6 rounded-2xl border border-grp-steel flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-grp-red/20 border border-grp-red/50 flex items-center justify-center text-grp-red text-xl font-black">
            {user.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-xl font-black text-white">{user.name}</h1>
            <p className="text-xs text-gray-400">{user.companyName} {user.gstin ? `• GSTIN: ${user.gstin}` : ''}</p>
            <p className="text-[11px] text-gray-500">{user.email} • {user.phone}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="flex items-center gap-1.5 bg-grp-black hover:bg-red-950 border border-grp-steel text-gray-300 hover:text-red-400 px-4 py-2 rounded-xl text-xs font-bold transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>LOGOUT</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-grp-steel pb-2">
        <button
          onClick={() => setActiveTab('ORDERS')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
            activeTab === 'ORDERS'
              ? 'bg-grp-red text-white shadow-glow-red'
              : 'bg-grp-charcoal text-gray-300 hover:bg-grp-steel'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>MY ORDERS ({userOrders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('QUOTES')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
            activeTab === 'QUOTES'
              ? 'bg-grp-red text-white shadow-glow-red'
              : 'bg-grp-charcoal text-gray-300 hover:bg-grp-steel'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>MY QUOTE REQUESTS ({userQuotes.length})</span>
        </button>
      </div>

      {/* Orders Tab View */}
      {activeTab === 'ORDERS' && (
        <div className="space-y-4">
          {userOrders.length === 0 ? (
            <div className="text-center py-12 bg-grp-charcoal/50 rounded-2xl border border-grp-steel space-y-3">
              <p className="text-gray-400 text-xs">You have no active orders placed yet.</p>
              <button
                onClick={() => navigate('/products')}
                className="bg-grp-red hover:bg-grp-redHover text-white px-4 py-2 rounded-lg text-xs font-bold uppercase shadow-glow-red"
              >
                EXPLORE PRODUCTS
              </button>
            </div>
          ) : (
            userOrders.map((order) => (
              <div key={order.id} className="p-6 bg-grp-charcoal rounded-2xl border border-grp-steel space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-grp-steel pb-3">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-mono">ORDER DATE: {order.createdAt}</span>
                    <h3 className="text-white font-black text-sm">{order.id}</h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-600/40 text-[10px] font-bold px-2.5 py-1 rounded">
                      {order.paymentStatus}
                    </span>
                    <button
                      onClick={() => navigate(`/order-tracking?orderId=${order.id}`)}
                      className="bg-grp-red hover:bg-grp-redHover text-white px-3 py-1.5 rounded-lg text-xs font-bold uppercase shadow-glow-red"
                    >
                      TRACK SHIPMENT
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-xs text-gray-300">
                      <span>• {item.product.name} (x{item.quantity})</span>
                      <span className="font-bold text-white">₹{((item.product.price || 0) * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-grp-steel/50 flex justify-between items-center text-xs">
                  <span className="text-gray-400">Current Status: <strong className="text-grp-red">{order.orderStatus}</strong></span>
                  <span className="text-white font-bold text-sm">Grand Total: ₹{order.grandTotal.toLocaleString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Quotes Tab View */}
      {activeTab === 'QUOTES' && (
        <div className="space-y-4">
          {userQuotes.length === 0 ? (
            <div className="text-center py-12 bg-grp-charcoal/50 rounded-2xl border border-grp-steel space-y-3">
              <p className="text-gray-400 text-xs">You have no active quote requests submitted.</p>
              <button
                onClick={() => navigate('/quote')}
                className="bg-grp-red hover:bg-grp-redHover text-white px-4 py-2 rounded-lg text-xs font-bold uppercase shadow-glow-red"
              >
                REQUEST A QUOTE
              </button>
            </div>
          ) : (
            userQuotes.map((quote) => (
              <div key={quote.id} className="p-6 bg-grp-charcoal rounded-2xl border border-grp-steel space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-grp-steel pb-3">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-mono">SUBMITTED: {quote.createdAt}</span>
                    <h3 className="text-white font-black text-sm">{quote.id} - {quote.productName}</h3>
                  </div>

                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded border uppercase ${
                    quote.status === 'QUOTE SENT'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-600/50'
                      : 'bg-amber-950 text-amber-300 border-amber-600/50'
                  }`}>
                    {quote.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-gray-300">
                  <div>
                    <span className="text-gray-400 block">Category:</span>
                    <span className="text-white font-bold">{quote.category}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Material:</span>
                    <span className="text-white font-bold">{quote.material}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Attached Drawing:</span>
                    <span className="text-white font-bold">{quote.drawingFile?.fileName || 'No CAD attached'}</span>
                  </div>
                </div>

                {quote.quotedPrice && (
                  <div className="p-3 bg-grp-black rounded-xl border border-grp-red/40 flex justify-between items-center text-xs">
                    <div>
                      <span className="text-gray-400 block">APPROVED B2B QUOTE AMOUNT</span>
                      <span className="text-lg font-black text-white">₹{quote.totalAmount?.toLocaleString()}</span>
                    </div>
                    <button
                      onClick={() => navigate('/checkout')}
                      className="bg-grp-red hover:bg-grp-redHover text-white px-4 py-2 rounded-lg text-xs font-bold uppercase shadow-glow-red"
                    >
                      PAY & COMMENCE PRODUCTION
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
