import React from 'react';
import { useOrder } from '../context/OrderContext';
import { OrderStatus } from '../types';
import { Truck, CheckCircle2, Clock, Package, MapPin, ShieldCheck } from 'lucide-react';

interface OrderTrackingPageProps {
  navigate: (path: string) => void;
  orderIdParam?: string;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({ navigate, orderIdParam }) => {
  const { orders } = useOrder();

  const selectedOrder = orders.find((o) => o.id === orderIdParam) || orders[0];

  const STAGES: OrderStatus[] = [
    'Order Received',
    'Payment Confirmed',
    'Under Review',
    'In Production',
    'Quality Check',
    'Packed',
    'Dispatched',
    'In Transit',
    'Delivered',
  ];

  const currentStageIndex = selectedOrder ? STAGES.indexOf(selectedOrder.orderStatus) : 3;

  return (
    <div className="max-w-4xl mx-auto px-4 space-y-8 py-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-grp-red">LIVE LOGISTICS</span>
        <h1 className="text-3xl font-black text-white tracking-tight uppercase">
          B2B SHIPMENT & PRODUCTION TRACKING
        </h1>
        <p className="text-gray-300 text-xs">Real-time status tracking for tooling manufacturing and courier dispatch.</p>
      </div>

      {!selectedOrder ? (
        <div className="text-center py-12 text-gray-400 text-xs">No active orders available for tracking.</div>
      ) : (
        <div className="bg-grp-charcoal p-6 sm:p-8 rounded-2xl border border-grp-steel space-y-8 shadow-2xl">
          {/* Order Header Summary */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-grp-steel pb-6">
            <div>
              <span className="text-[10px] text-gray-400 font-mono block">TRACKING ORDER ID</span>
              <h2 className="text-xl font-black text-white">{selectedOrder.id}</h2>
              <span className="text-xs text-gray-300">{selectedOrder.companyName} ({selectedOrder.customerName})</span>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <span className="text-[10px] text-gray-400 block">ESTIMATED DELIVERY</span>
              <span className="text-sm font-bold text-emerald-400">
                {selectedOrder.estimatedDelivery || 'Confirmed after production completion'}
              </span>
              <span className="text-[11px] text-gray-400 block">Courier: {selectedOrder.courierName || 'VRL Logistics Express'}</span>
              <span className="text-[11px] text-gray-400 font-mono block">AWB: {selectedOrder.trackingNumber || 'VRL-LUD-884920'}</span>
            </div>
          </div>

          {/* 9-Stage Visual Timeline */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-grp-red uppercase tracking-wider">
              MANUFACTURING & DISPATCH TIMELINE
            </h3>

            <div className="relative border-l-2 border-grp-steel ml-4 space-y-6">
              {STAGES.map((stage, idx) => {
                const isPassed = idx <= currentStageIndex;
                const isCurrent = idx === currentStageIndex;

                return (
                  <div key={stage} className="relative pl-6">
                    {/* Stage Marker Circle */}
                    <div
                      className={`absolute -left-[11px] top-0 w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all ${
                        isCurrent
                          ? 'bg-grp-red border-white shadow-glow-red scale-125 z-10'
                          : isPassed
                          ? 'bg-emerald-500 border-emerald-300'
                          : 'bg-grp-black border-grp-steel'
                      }`}
                    >
                      {isPassed && <CheckCircle2 className="w-3 h-3 text-black font-extrabold" />}
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold uppercase tracking-wide ${
                            isCurrent
                              ? 'text-grp-red font-black text-sm'
                              : isPassed
                              ? 'text-white'
                              : 'text-gray-500'
                          }`}
                        >
                          {stage}
                        </span>
                        {isCurrent && (
                          <span className="bg-grp-red/20 text-grp-red border border-grp-red/40 text-[9px] font-bold px-2 py-0.5 rounded uppercase animate-pulse">
                            IN PROGRESS
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-400">
                        {idx === 0 && 'Order logged into GRP manufacturing queue.'}
                        {idx === 1 && 'Razorpay B2B payment verified.'}
                        {idx === 2 && 'Drawing dimensions & material specs verified.'}
                        {idx === 3 && 'CNC Wire Cut EDM & VMC tooling in progress.'}
                        {idx === 4 && 'CMM dimensional inspection & hardness check.'}
                        {idx === 5 && 'Anti-rust oil coated & protective wood crate packing.'}
                        {idx === 6 && 'Handed over to courier express hub.'}
                        {idx === 7 && 'En-route to customer facility.'}
                        {idx === 8 && 'Successfully delivered and signed.'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Delivery Address Card */}
          <div className="p-4 bg-grp-black rounded-xl border border-grp-steel flex items-center gap-3 text-xs">
            <MapPin className="w-5 h-5 text-grp-red shrink-0" />
            <div>
              <span className="text-gray-400 block font-semibold">DELIVERY ADDRESS:</span>
              <span className="text-white font-medium">
                {selectedOrder.shippingAddress.address}, {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.pincode}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
