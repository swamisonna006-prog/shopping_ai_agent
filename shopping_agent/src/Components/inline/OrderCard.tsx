import React from 'react';
import { Order } from '../../types';
import { Package, Calendar, MapPin, CreditCard } from 'lucide-react';

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({ order }: OrderCardProps) {
  // Simple graphic representation based on item type
  const renderItemIcon = (type: string) => {
    switch (type) {
      case 'headphones':
        return (
          <div className="w-12 h-12 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 flex-shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a9 9 0 0118 0v6M4 16h4v4H4v-4zm12 0h4v4h-4v-4z" />
            </svg>
          </div>
        );
      case 'keyboard':
        return (
          <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 flex-shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-8v8m-4-8v8m8-8v8M3 6h18a2 2 0 012 2v8a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2z" />
            </svg>
          </div>
        );
      case 'mouse':
        return (
          <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 flex-shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a6 6 0 00-6 6v6a6 6 0 0012 0V9a6 6 0 00-6-6zm0 0v6m-3 0h6" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-12 h-12 rounded-lg bg-slate-50 text-slate-500 flex items-center justify-center border border-slate-100 flex-shrink-0">
            <Package className="w-6 h-6" />
          </div>
        );
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Shipped':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Processing':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Canceled':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Refunded':
        return 'bg-violet-50 text-violet-700 border-violet-200';
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-sm overflow-hidden my-2 max-w-md w-full animate-fade-in">
      {/* Header */}
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Order ID</span>
          <span className="text-sm font-bold text-slate-700">#{order.id}</span>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${getStatusColor(order.status)}`}>
          {order.status}
        </span>
      </div>

      {/* Item Body */}
      <div className="p-4 flex gap-4 border-b border-slate-50">
        {renderItemIcon(order.image)}
        <div className="flex flex-col justify-center">
          <h4 className="text-sm font-semibold text-slate-800 line-clamp-1">{order.items}</h4>
          <span className="text-xs text-slate-400 mt-0.5">Purchased on {order.date}</span>
        </div>
      </div>

      {/* Info Rows */}
      <div className="px-4 py-3 bg-white flex flex-col gap-2.5 text-xs text-slate-600 border-b border-slate-50">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
          <div className="flex flex-col">
            <span className="font-semibold text-slate-700">Shipping Address</span>
            <span className="text-slate-500 mt-0.5 leading-normal">{order.address}</span>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <CreditCard className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
          <div className="flex flex-col">
            <span className="font-semibold text-slate-700">Payment & Cost</span>
            <span className="text-slate-500 mt-0.5">{order.paymentMethod} • <span className="font-bold text-slate-800">₹{order.amount.toLocaleString('en-IN')}</span></span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-4 py-3 bg-slate-50 flex items-center justify-between gap-3 text-xs">
        <span className="text-slate-400">Need help with this order?</span>
        <button className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold rounded-lg shadow-sm transition">
          View Invoice
        </button>
      </div>
    </div>
  );
}
